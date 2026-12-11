import { StyleSheet } from 'react-native';

import { PeriodControls } from '@/components/charts/period-controls';
import { Screen } from '@/components/layout/screen';
import { ParamStatsCard } from '@/components/stats/param-stats-card';
import { periodTexts } from '@/components/stats/period-texts';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { StatGrid } from '@/components/ui/stat-grid';
import { useAppData } from '@/context/app-data';
import { usePeriod } from '@/hooks/use-period';
import { usePet } from '@/hooks/use-pet';
import { toKey } from '@/lib/date';
import { formatJoined, formatNumber, formatShortDate, pluralDays } from '@/lib/format';
import { bestDay, paramPeriodStats } from '@/lib/stats';

export default function StatsScreen() {
  const { state, today } = useAppData();
  const { count: streak } = usePet();
  const period = usePeriod('m');
  const texts = periodTexts(period.mode, period.isCurrent);

  const registered = period.days.map(toKey).filter((k) => state.entries[k]);
  const elapsed = period.days.filter((d) => d <= today).length;
  const best = bestDay(registered, state.entries, state.params);

  return (
    <Screen title="Estadísticas">
      <PeriodControls period={period} />

      <Card>
        <StatGrid
          items={[
            { label: 'Días registrados', value: `${registered.length} / ${elapsed}` },
            { label: 'Racha actual', value: pluralDays(streak) },
            { label: 'Mejor día', value: best ? formatShortDate(best.key) : '—' },
            { label: 'Promedio del día', value: best ? formatNumber(best.avg) : '—' },
          ]}
        />
        {state.joined && (
          <AppText size={14} tone="muted" style={styles.joined}>
            {formatJoined(state.joined, today)}
          </AppText>
        )}
      </Card>

      {state.params.map((p, i) => (
        <ParamStatsCard
          key={p.id}
          name={p.name}
          index={i}
          stats={paramPeriodStats(period.days, period.previousDays, state.entries, p.id)}
          periodText={texts.period}
          compareText={texts.compare}
          emptyText={texts.empty}
        />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  joined: { marginTop: 4 },
});
