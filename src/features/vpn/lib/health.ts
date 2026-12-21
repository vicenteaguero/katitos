/** How long ago it reported in, in her words. */
export function lastSeen(iso: string | null, now = Date.now()): string {
  if (!iso) return 'never';
  const at = Date.parse(iso);
  if (!Number.isFinite(at)) return 'unknown';
  const mins = Math.max(0, Math.floor((now - at) / 60_000));
  if (mins < 2) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} h ago`;
  return `${Math.floor(hrs / 24)} d ago`;
}

/** 0.9931 → "99.3%". Under a full window it is a floor, never a promise. */
export function uptimeText(v: number | null): string {
  if (v == null) return '-';
  return `${(v * 100).toFixed(v > 0.99 ? 1 : 0)}%`;
}
