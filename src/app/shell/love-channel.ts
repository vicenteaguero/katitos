import type { RealtimeChannel } from '@supabase/supabase-js';
import { supabase } from '@kernel/supabase';

/**
 * The love-burst broadcast channel. Sending love plays an on-screen burst for
 * the sender instantly and - over this Supabase broadcast channel - on the
 * partner's screen too. (The native push still covers the app-closed case.)
 */
export type BurstKind = 'love' | 'cheer' | 'cheerHim';
type Listener = (note: string, kind: BurstKind) => void;
const listeners = new Set<Listener>();
let live: { channel: RealtimeChannel; sender: string } | undefined;

function send(note: string, kind: BurstKind): void {
  if (live) {
    void live.channel
      .send({
        type: 'broadcast',
        event: kind,
        payload: { note, from: live.sender },
      })
      .catch(() => {});
  }
  listeners.forEach((l) => l(note, kind));
}

/** Broadcast + play a love burst. Safe to call from anywhere. */
export function sendLoveBurst(note: string): void {
  send(note, 'love');
}

/** Broadcast + play the congratulations festival: all of someone's habits are in. */
export function sendCheerBurst(note: string, forHim = false): void {
  send(note, forHim ? 'cheerHim' : 'cheer');
}

/** The subscription belongs to the active account, including after sign-out. */
export function addLoveListener(
  self: string | undefined,
  partner: string | undefined,
  listener: Listener
): () => void {
  listeners.add(listener);
  if (!self || !partner)
    return () => {
      listeners.delete(listener);
    };
  const channel = supabase.channel('love-burst', {
    config: { private: true, broadcast: { self: false } },
  });
  let current = true;
  for (const kind of ['love', 'cheer', 'cheerHim'] as const) {
    channel.on('broadcast', { event: kind }, ({ payload }) => {
      if (
        !current ||
        payload?.from !== partner ||
        typeof payload.note !== 'string'
      )
        return;
      listener(payload.note.slice(0, 300), kind);
      if (kind === 'love' && typeof payload.id === 'string') {
        void channel
          .send({
            type: 'broadcast',
            event: 'received',
            payload: { id: payload.id, from: self },
          })
          .catch(() => {});
      }
    });
  }
  void supabase.realtime
    .setAuth()
    .then(() => {
      if (!current) return;
      channel.subscribe();
      live = { channel, sender: self };
    })
    .catch(() => {});
  return () => {
    current = false;
    if (live?.channel === channel) live = undefined;
    listeners.delete(listener);
    void supabase.removeChannel(channel);
  };
}
