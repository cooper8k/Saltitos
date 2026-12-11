import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { GradientFill } from '@/components/ui/gradient-fill';
import { LEVEL_MAX, LEVEL_MIN } from '@/constants/params';
import { useAppTheme } from '@/context/app-theme';

/** "Nivel 1 ▬▬▬ Nivel 10" */
export function HeatLegend() {
  const { colors } = useAppTheme();
  return (
    <View style={styles.row}>
      <AppText size={13} tone="muted">
        Nivel {LEVEL_MIN}
      </AppText>
      <View style={[styles.bar, { borderColor: colors.line }]}>
        <GradientFill from={colors.card} to={colors.heat} />
      </View>
      <AppText size={13} tone="muted">
        Nivel {LEVEL_MAX}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  bar: { flex: 1, height: 10, borderRadius: 6, borderWidth: 1, overflow: 'hidden' },
});
