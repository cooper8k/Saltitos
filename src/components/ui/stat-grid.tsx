import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from './app-text';

export type StatItem = { label: string; value: string };

/** Cuadrícula de datos "etiqueta / valor": 4 columnas, o 2 en pantallas angostas. */
export function StatGrid({ items }: { items: StatItem[] }) {
  const { width } = useWindowDimensions();
  const columns = width < 380 ? 2 : 4;
  return (
    <View style={styles.grid}>
      {items.map((it) => (
        <View key={it.label} style={{ width: `${100 / columns}%`, paddingRight: 8, paddingBottom: 8 }}>
          <AppText size={13} tone="muted">
            {it.label}
          </AppText>
          <AppText font="extrabold" size={18} numberOfLines={1} style={styles.value}>
            {it.value}
          </AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  value: { fontVariant: ['tabular-nums'] },
});
