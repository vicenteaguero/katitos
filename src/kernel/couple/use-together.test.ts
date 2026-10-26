import { describe, expect, it } from 'vitest';
import { isTogetherOn } from './use-together';

const RUSSIA = [
  {
    starts_on: '2026-10-24',
    ends_on: '2027-01-14',
    timezone: 'Asia/Novosibirsk',
  },
];

describe('a together day', () => {
  it('counts both ends of a period', () => {
    expect(isTogetherOn('2026-10-24', RUSSIA)).toBe(true);
    expect(isTogetherOn('2027-01-14', RUSSIA)).toBe(true);
  });

  it('is not a day outside every period', () => {
    expect(isTogetherOn('2026-10-23', RUSSIA)).toBe(false);
    expect(isTogetherOn('2027-01-15', RUSSIA)).toBe(false);
    expect(isTogetherOn('2026-10-30', undefined)).toBe(false);
  });
});
