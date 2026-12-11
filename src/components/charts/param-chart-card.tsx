import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { useParamColor } from '@/hooks/use-param-color';
import { formatNumber } from '@/lib/format';
import type { ChartSeries } from '@/lib/stats';

import { LineChart } from './line-chart';

type Props = {
  name: string;
  /** Posición del parámetro (define su color). */
  index: number;
  series: ChartSeries;
  /** Promedio de los valores del período (no de los promedios mensuales). */
  average: number | null;
  dense?: boolean;
};

export function ParamChartCard({ name, index, series, average, dense }: Props) {
  const { color, textColor } = useParamColor(index);
  return (
    <Card>
      <View style={styles.header}>
        <AppText font="hand" size={28} color={textColor} style={styles.title} numberOfLines={1}>
          {name}
        </AppText>
        <AppText size={14} tone="muted">
          Promedio {formatNumber(average)}
        </AppText>
      </View>
      <LineChart {...series} color={color} lineColor={textColor} dense={dense} />
    </Card>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, marginBottom: 6 },
  title: { flex: 1 },
});
