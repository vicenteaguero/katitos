import { describe, expect, it } from 'vitest';
import { lastSeen, uptimeText } from './health';

describe('lastSeen', () => {
  const now = Date.parse('2026-09-05T12:00:00Z');

  it('says never when it has never reported', () => {
    expect(lastSeen(null, now)).toBe('never');
  });

  it('rounds the freshest beats to "just now"', () => {
    expect(lastSeen('2026-09-05T11:59:10Z', now)).toBe('just now');
  });

  it('keeps the minutes on the same side of the awake threshold as the server', () => {
    for (const [seconds, label] of [
      [160, '2 min ago'],
      [179, '2 min ago'],
      [180, '3 min ago'],
      [190, '3 min ago'],
      [36 * 3600, '1 d ago'],
    ] as const) {
      expect(lastSeen(new Date(now - seconds * 1000).toISOString(), now)).toBe(
        label
      );
    }
    expect(lastSeen('unreadable', now)).toBe('unknown');
  });

  it('counts up through minutes, hours and days', () => {
    expect(lastSeen('2026-09-05T11:41:00Z', now)).toBe('19 min ago');
    expect(lastSeen('2026-09-05T07:00:00Z', now)).toBe('5 h ago');
    expect(lastSeen('2026-09-02T12:00:00Z', now)).toBe('3 d ago');
  });
});

describe('uptimeText', () => {
  it('keeps a decimal only where it carries information', () => {
    expect(uptimeText(0.9993)).toBe('99.9%');
    expect(uptimeText(0.84)).toBe('84%');
  });

  it('shows a dash rather than 0% for a server with no history', () => {
    expect(uptimeText(null)).toBe('-');
  });
});
