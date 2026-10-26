-- ════════════════════════════════════════════════════════════════════════
-- Katitos - the days we live in the same city
--
--   From 24 October 2026 to 14 January 2027 we are both in Novosibirsk. Every
--   rule in the app that splits a day in two (the double Polaroid, the call
--   that keeps the streak, the reminders, the quiet hours) assumed an ocean
--   between us. This makes "together" a fact the database knows:
--
--   1. `together_periods` holds the stretches we share a city, with its zone.
--   2. `couple_members.home_timezone` is where each of us lives. `timezone`
--      stays the zone every rule reads, and `sync_member_zones()` points it at
--      the shared city while a period runs and back home once it ends. Home's
--      clocks read `home_timezone`, so Curicó still shows Curicó time.
--   3. On a together day the Polaroid is ONE photo, ours: whoever shoots first
--      fills it, and the other's shot replaces it instead of adding a half.
--   4. On a together day the shared habit ("We talked") is not owed.
--
--   A future trip is one insert into `together_periods`. Nothing else changes.
-- ════════════════════════════════════════════════════════════════════════

-- ── the periods ────────────────────────────────────────────────────────────
create table if not exists public.together_periods (
  id         uuid primary key default gen_random_uuid(),
  starts_on  date not null,
  ends_on    date not null,
  timezone   text not null,
  created_at timestamptz not null default now(),
  constraint together_periods_order check (ends_on >= starts_on)
);

alter table public.together_periods enable row level security;

drop policy if exists together_periods_select on public.together_periods;
create policy together_periods_select on public.together_periods
  for select using (public.is_member());

insert into public.together_periods (starts_on, ends_on, timezone)
select '2026-10-24', '2027-01-14', 'Asia/Novosibirsk'
 where not exists (
   select 1 from public.together_periods where starts_on = '2026-10-24'
 );

-- Is this civil date one we live in the same city?
create or replace function public.together_on(d date)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.together_periods p
     where d between p.starts_on and p.ends_on
  );
$$;

revoke execute on function public.together_on(date) from public;
grant execute on function public.together_on(date) to authenticated;

-- ── where each of us lives, and where we are ───────────────────────────────
alter table public.couple_members
  add column if not exists home_timezone text;

update public.couple_members
   set home_timezone = timezone
 where home_timezone is null;

-- While a period runs (by its own city's calendar) we are both on its zone;
-- otherwise each of us is back on our own.
create or replace function public.sync_member_zones()
returns void
language sql
security definer
set search_path = public
as $$
  with here as (
    select p.timezone from public.together_periods p
     where date(now() at time zone public.safe_tz(p.timezone))
           between p.starts_on and p.ends_on
     order by p.starts_on desc
     limit 1
  )
  update public.couple_members m
     set timezone = coalesce((select timezone from here), m.home_timezone)
   where m.home_timezone is not null
     and m.timezone is distinct from
         coalesce((select timezone from here), m.home_timezone);
$$;

revoke execute on function public.sync_member_zones() from public;

-- Hourly is exact: every zone we use sits on a whole hour.
do $reschedule$
begin
  perform cron.unschedule('sync-member-zones');
exception
  when others then null; -- no such job yet
end;
$reschedule$;

select cron.schedule(
  'sync-member-zones',
  '0 * * * *',
  $job$select public.sync_member_zones();$job$
);

select public.sync_member_zones();

-- ── one Polaroid a day while together ──────────────────────────────────────
create or replace function public.polaroids_guard()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  existing public.polaroids;
begin
  if tg_op = 'INSERT' then
    new.user_id   := auth.uid();
    new.taken_by  := auth.uid();
    new.is_shared := public.together_on(new.day);

    if not public.polaroid_day_open(new.day) then
      raise exception 'polaroid day % is closed', new.day
        using errcode = 'P0001', hint = 'day_closed';
    end if;

    if new.is_shared then
      -- The day already has our photo: this shot replaces it rather than
      -- becoming a second one. The insert itself is dropped, quietly, so the
      -- client's ordinary upsert works for whichever of us shoots.
      select * into existing from public.polaroids p
       where p.day = new.day
       order by p.is_shared desc, p.created_at
       limit 1;
      if found then
        update public.polaroids
           set image_path = new.image_path,
               caption    = coalesce(new.caption, existing.caption)
         where id = existing.id;
        return null;
      end if;
      return new;
    end if;

    if exists (
      select 1 from public.polaroids p where p.day = new.day and p.is_shared
    ) then
      raise exception 'day % already holds a shared photo', new.day
        using errcode = 'P0001', hint = 'day_shared';
    end if;

    return new;
  end if;

  -- UPDATE: identity and history are immutable. A together day's photo is
  -- ours, so touching one makes it shared.
  new.id         := old.id;
  new.day        := old.day;
  new.user_id    := old.user_id;
  new.taken_by   := old.taken_by;
  new.is_shared  := old.is_shared or public.together_on(old.day);
  new.created_at := old.created_at;

  -- Captions: either of us, any day, forever. Pixels: only your own row, or
  -- our shared one on a together day, and only while the day is still open.
  if new.image_path is distinct from old.image_path then
    if not public.together_on(old.day) then
      if old.is_shared then
        raise exception 'that photo is part of our history'
          using errcode = 'P0001', hint = 'shared_locked';
      end if;
      if old.user_id <> auth.uid() then
        raise exception 'not your polaroid'
          using errcode = 'P0001', hint = 'not_owner';
      end if;
    end if;
    if not public.polaroid_day_open(old.day) then
      raise exception 'polaroid day % is closed', old.day
        using errcode = 'P0001', hint = 'day_closed';
    end if;
  end if;

  return new;
end;
$$;

-- The two days already shot as halves: 24th (his) and 25th (hers), each a
-- photo of both of us. Each day holds a single row, so each becomes the day's.
update public.polaroids
   set is_shared = true
 where public.together_on(day) and not is_shared;

-- ── the call is not owed while together ────────────────────────────────────
create or replace function public.streak_days()
returns integer
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  max_local date;
  subject   uuid;
  d         date;
  n         integer := 0;
  guard     integer := 0;
  total     integer;
  others_ok boolean;
  complete  boolean;
begin
  select max(date(now() at time zone public.safe_tz(m.timezone)))
    into max_local from public.couple_members m;
  if max_local is null then
    return 0;
  end if;
  select m.user_id into subject
    from public.couple_members m where not m.is_admin limit 1;

  d := max_local;
  loop
    guard := guard + 1;
    exit when guard > 3650;

    select count(*),
           count(*) filter (
             where h.user_id is distinct from subject
               and not exists (
                 select 1 from public.habit_entries e
                  where e.habit_id = h.id and e.day = d
                    and e.revoked_at is null
               )
           ) = 0
      into total, others_ok
      from public.habits h
     where h.schedule = 'daily'
       and h.effective_from <= d
       and (h.archived_at is null or date(h.archived_at) > d)
       and not (h.kind = 'shared' and public.together_on(d));

    complete := total > 0 and others_ok
      and (subject is null
           or not public.habit_short(subject, d)
           or public.habit_cheat_day(subject, d));

    if complete then
      n := n + 1;
    elsif d + 1 >= max_local then
      null;
    else
      exit;
    end if;

    d := d - 1;
  end loop;

  return n;
end;
$$;

revoke execute on function public.streak_days() from public;
grant execute on function public.streak_days() to authenticated;
