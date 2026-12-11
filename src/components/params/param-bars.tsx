import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { ProgressBar } from '@/components/ui/progress-bar';
import { LEVEL_MAX, paramColor } from '@/constants/params';
import { useAppData } from '@/context/app-data';
import type { Entry } from '@/types';

/** Una barra por parámetro con el nivel registrado ese día. */
export function ParamBars({ entry }: { entry: Entry | undefined }) {
  const { state } = useAppData();
  return (
    <View>
      {state.params.map((p, i) => {
        const v = entry?.[p.id];
        return (
          <View key={p.id} style={styles.row}>
            <AppText size={15} numberOfLines={1} style={styles.name}>
              {p.name}
            </AppText>
            <View style={styles.bar}>
              <ProgressBar value={v ? (v / LEVEL_MAX) * 100 : 0} height={16} color={paramColor(i)} />
            </View>
            <AppText font="bold" align="right" style={styles.value}>
              {v ?? '—'}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 8 },
  name: { width: '38%' },
  bar: { flex: 1 },
  value: { width: 32, fontVariant: ['tabular-nums'] },
});
