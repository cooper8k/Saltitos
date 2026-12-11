import { StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { StatGrid } from '@/components/ui/stat-grid';
import { useParamColor } from '@/hooks/use-param-color';
import { formatDiff, formatNumber, formatShortDate } from '@/lib/format';
import type { paramPeriodStats } from '@/lib/stats';

type Props = {
  name: string;
  /** Posición del parámetro (define su color). */
  index: number;
  stats: ReturnType<typeof paramPeriodStats>;
  /** "Este mes", "Esa semana"… */
  periodText: string;
  /** "vs mes anterior"… */
  compareText: string;
  emptyText: string;
};

export function ParamStatsCard({ name, index, stats, periodText, compareText, emptyText }: Props) {
  const { textColor } = useParamColor(index);
  return (
    <Card>
      <AppText font="hand" size={28} color={textColor}>
        {name}
      </AppText>
      {!stats ? (
        <AppText size={15} tone="muted" style={styles.gap}>
          {emptyText}
        </AppText>
      ) : (
        <>
          <AppText style={styles.gap}>
            {periodText} tu promedio de “{name}” fue de
          </AppText>
          <AppText font="hand" size={46}>
            {formatNumber(stats.avg)}
          </AppText>
          <StatGrid
            items={[
              { label: 'Máximo', value: `${stats.max.value} · ${formatShortDate(stats.max.key)}` },
              { label: 'Mínimo', value: `${stats.min.value} · ${formatShortDate(stats.min.key)}` },
              { label: 'Registros', value: String(stats.count) },
              { label: compareText, value: formatDiff(stats.diff) },
            ]}
          />
        </>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  gap: { marginTop: 4, marginBottom: 6 },
});
