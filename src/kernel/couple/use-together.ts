import { useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@kernel/supabase';
import type { Tables } from '@kernel/supabase';
import { qk } from '@kernel/query';

export type TogetherPeriod = Pick<
  Tables<'together_periods'>,
  'starts_on' | 'ends_on' | 'timezone'
>;

/**
 * Is this civil date one we live in the same city?
 *
 * The same rule as `public.together_on()`: both ends of a period count. While
 * together the Polaroid is one photo, ours, and the call is not owed.
 */
export function isTogetherOn(
  day: string,
  periods: readonly TogetherPeriod[] | undefined
): boolean {
  return (periods ?? []).some((p) => day >= p.starts_on && day <= p.ends_on);
}

/** The stretches we share a city, and a test for any one day. */
export function useTogether() {
  const { data: periods, isLoading } = useQuery({
    queryKey: qk.couple.together(),
    queryFn: async () => {
      const { data, error } = await supabase
        .from('together_periods')
        .select('starts_on, ends_on, timezone')
        .order('starts_on');
      if (error) throw error;
      return data as TogetherPeriod[];
    },
    staleTime: 60 * 60_000,
  });
  const isTogether = useCallback(
    (day: string) => isTogetherOn(day, periods),
    [periods]
  );
  return { periods, isTogether, isLoading };
}
