import { useMemo } from 'react';

import { useAppData } from '@/context/app-data';
import { computeStreak, stageProgress } from '@/lib/stats';

/** Racha actual y etapa de la mascota. */
export function usePet() {
  const { state, today } = useAppData();
  return useMemo(() => {
    const streak = computeStreak(state.entries, today);
    return { ...streak, ...stageProgress(streak.count) };
  }, [state.entries, today]);
}
