import { useMemo, useState } from 'react';

import { useAppData } from '@/context/app-data';
import { getPeriodDays, periodLabel, shiftPeriod } from '@/lib/stats';
import type { PeriodMode } from '@/types';

/** Estado de navegación por semana / mes / año, compartido por Gráficos y Estadísticas. */
export function usePeriod(initialMode: PeriodMode) {
  const { today } = useAppData();
  const [mode, setModeState] = useState<PeriodMode>(initialMode);
  const [ref, setRef] = useState(today);

  const days = useMemo(() => getPeriodDays(mode, ref), [mode, ref]);
  const isCurrent = days[days.length - 1] >= today;

  return {
    mode,
    days,
    isCurrent,
    label: periodLabel(mode, days),
    previousDays: useMemo(() => getPeriodDays(mode, shiftPeriod(mode, days, -1)), [mode, days]),
    setMode: (m: PeriodMode) => {
      setModeState(m);
      setRef(today);
    },
    goPrevious: () => setRef(shiftPeriod(mode, days, -1)),
    goNext: () => {
      const next = shiftPeriod(mode, days, 1);
      setRef(next > today ? today : next);
    },
  };
}
