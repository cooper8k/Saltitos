import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { getDayPhase } from '@/lib/day-phase';

const CHECK_EVERY_MS = 60_000;

/** Momento del día (mañana, atardecer o noche); se actualiza cada minuto y al volver a la app. */
export function useDayPhase() {
  const [phase, setPhase] = useState(() => getDayPhase(new Date()));

  useEffect(() => {
    const refresh = () => setPhase(getDayPhase(new Date()));
    const id = setInterval(refresh, CHECK_EVERY_MS);
    const sub = AppState.addEventListener('change', (s) => s === 'active' && refresh());
    return () => {
      clearInterval(id);
      sub.remove();
    };
  }, []);

  return phase;
}
