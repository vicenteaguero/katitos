import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@kernel/supabase';
import { useMembers, useUserId } from '@kernel/auth';
import { qk } from '@kernel/query';
import type { Wishlist, WishlistItem } from '../types';

/** Him → "For Katito", her → "For Katita". */
function giftListTitle(role: string | null | undefined): string {
  return role === 'a' ? "Katito's wishes" : "Katita's wishes";
}

/** The titles earlier versions provisioned, which we quietly rename. */
const OLD_TITLES = new Set(['For Katito', 'For Katita']);

/**
 * The gift lists - one per person, self-provisioned on first open.
 *
 * Production ships no seed, so the two lists have to create themselves the way
 * the album book does. Insert races are survivable: a duplicate just loses and
 * we re-read.
 */
export function useWishlists() {
  const { data: members } = useMembers();
  const uid = useUserId();
  const ready = !!uid && (members?.length ?? 0) > 0;
  const cache = useQueryClient();
  useEffect(() => {
    if (!ready) return;
    let current = true;
    const refresh = () => {
      if (current)
        void cache.invalidateQueries({
          queryKey: qk.wishlists.all(),
          predicate: (q) => q.queryKey[1] !== 'list',
        });
    };
    const channel = supabase
      .channel('katitos-wishes', { config: { private: true } })
      .on('broadcast', { event: 'changed' }, ({ payload }) => {
        if (!current || typeof payload?.id !== 'string') return;
        if (payload.shared === false) {
          const items = {
            queryKey: qk.wishlists.all(),
            predicate: (q: { queryKey: readonly unknown[] }) =>
              q.queryKey[2] === 'items',
          };
          void cache.cancelQueries(items);
          cache.setQueriesData<WishlistItem[]>(items, (old) =>
            old?.filter((row) => row.id !== payload.id || row.added_by === uid)
          );
        }
        refresh();
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') refresh();
      });
    return () => {
      current = false;
      void supabase.removeChannel(channel);
    };
  }, [ready, uid, cache]);

  return useQuery({
    queryKey: qk.wishlists.list(),
    enabled: ready,
    queryFn: async (): Promise<Wishlist[]> => {
      const read = async () => {
        const { data, error } = await supabase
          .from('wishlists')
          .select('*')
          .order('position', { ascending: true })
          .order('created_at', { ascending: true });
        if (error) throw error;
        return data ?? [];
      };

      let lists = await read();

      // One gift list per member, keyed by owner. Anything else they've made
      // (a shared "someday" list, say) is left exactly as it is.
      const missing = (members ?? []).filter(
        (m) => !lists.some((l) => l.owner_user_id === m.user_id)
      );
      if (missing.length > 0) {
        // Both clients agree on the first list's id. A partner can leave a
        // surprise there, but only its recipient can change the list itself.
        // Race each list independently so one existing row can't undo the other.
        await Promise.all(
          missing.map(async (m, i) => {
            const { error } = await supabase.from('wishlists').insert({
              id: m.user_id,
              title: giftListTitle(m.role),
              owner_user_id: m.user_id,
              emoji: m.emoji,
              position: i,
            });
            if (error && error.code !== '23505') throw error;
          })
        );
        lists = await read();
      }

      // Heal the lists we provisioned under the old names, and follow whatever
      // face each of us has chosen since. Only ever touches a list still
      // carrying a title we wrote ourselves - a list either of us renamed by
      // hand is left completely alone.
      const stale = lists.filter((l) => {
        if (l.owner_user_id !== uid) return false;
        const owner = (members ?? []).find(
          (m) => m.user_id === l.owner_user_id
        );
        if (!owner) return false;
        const wanted = giftListTitle(owner.role);
        const renamable = OLD_TITLES.has(l.title) || l.title === wanted;
        return renamable && (l.title !== wanted || l.emoji !== owner.emoji);
      });
      if (stale.length > 0) {
        await Promise.all(
          stale.map((l) => {
            const owner = (members ?? []).find(
              (m) => m.user_id === l.owner_user_id
            );
            return supabase
              .from('wishlists')
              .update({
                title: giftListTitle(owner?.role),
                emoji: owner?.emoji,
              })
              .eq('id', l.id);
          })
        );
        lists = await read();
      }
      return lists;
    },
  });
}

/**
 * The items on one list.
 *
 * Hidden items simply do not arrive for the person they're hidden from - the
 * filtering is in RLS, not here, so there is no way for the UI to leak one by
 * accident.
 */
export function useWishlistItems(listId: string | undefined) {
  return useQuery({
    queryKey: qk.wishlists.items(listId ?? 'none'),
    enabled: !!listId,
    gcTime: 0,
    staleTime: 0,
    refetchOnWindowFocus: 'always',
    refetchInterval: 30000,
    queryFn: async (): Promise<WishlistItem[]> => {
      const { data, error } = await supabase
        .from('wishlist_items')
        .select('*')
        .eq('list_id', listId as string)
        .order('got', { ascending: true })
        .order('position', { ascending: true })
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
}

/** How many items each list holds, for the list-of-lists screen. */
export function useWishlistCounts() {
  const userId = useUserId();
  return useQuery({
    queryKey: [...qk.wishlists.all(), 'counts', userId] as const,
    // Rows from the queryFn, Map in `select` - query data is persisted to
    // localStorage, and a Map does not survive that round-trip.
    queryFn: async () => {
      const { data, error } = await supabase
        .from('wishlist_items')
        .select('list_id, got');
      if (error) throw error;
      return data ?? [];
    },
    select: (rows) => {
      const out = new Map<string, { total: number; got: number }>();
      for (const row of rows) {
        const cur = out.get(row.list_id) ?? { total: 0, got: 0 };
        cur.total += 1;
        if (row.got) cur.got += 1;
        out.set(row.list_id, cur);
      }
      return out;
    },
  });
}
