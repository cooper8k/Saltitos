import { ParamChartCard } from '@/components/charts/param-chart-card';
import { PeriodControls } from '@/components/charts/period-controls';
import { Screen } from '@/components/layout/screen';
import { useAppData } from '@/context/app-data';
import { usePeriod } from '@/hooks/use-period';
import { buildSeries, mean, paramValues } from '@/lib/stats';
import type { PeriodMode } from '@/types';

const SUBTITLES: Record<PeriodMode, string> = {
  w: 'Promedio semanal',
  m: 'Promedio mensual',
  y: 'Promedio anual',
};

export default function ChartsScreen() {
  const { state } = useAppData();
  const period = usePeriod('w');

  return (
    <Screen title="Gráficos" subtitle={SUBTITLES[period.mode]}>
      <PeriodControls period={period} />
      {state.params.map((p, i) => (
        <ParamChartCard
          key={p.id}
          name={p.name}
          index={i}
          series={buildSeries(period.mode, period.days, state.entries, p.id)}
          average={mean(paramValues(period.days, state.entries, p.id).map((x) => x.value))}
          dense={period.mode === 'm'}
        />
      ))}
    </Screen>
  );
}
