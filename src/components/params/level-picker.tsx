import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { LEVEL_MAX, LEVEL_MIN } from '@/constants/params';
import { useAppTheme } from '@/context/app-theme';

/** Tinta fija sobre el círculo pastel elegido (se lee igual en modo claro y oscuro). */
const DARK_INK = '#2a1833';

const LEVELS = Array.from({ length: LEVEL_MAX - LEVEL_MIN + 1 }, (_, i) => LEVEL_MIN + i);

type Props = {
  label: string;
  value: number;
  color: string;
  onChange: (value: number) => void;
};

/** Elegir un nivel de 1 a 10 tocando un número (más cómodo en el celular que un deslizador). */
export function LevelPicker({ label, value, color, onChange }: Props) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.block, { borderBottomColor: colors.line }]}>
      <View style={styles.header}>
        <AppText font="extrabold" style={styles.label}>
          {label}
        </AppText>
        <AppText font="hand" size={28}>
          Nivel {value}
        </AppText>
      </View>

      <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.levels}>
        {LEVELS.map((n) => {
          const selected = n === value;
          const filled = n <= value;
          return (
            <Pressable
              key={n}
              accessibilityRole="radio"
              accessibilityLabel={`Nivel ${n}`}
              accessibilityState={{ selected }}
              onPress={() => onChange(n)}
              hitSlop={{ top: 6, bottom: 6 }}
              style={[
                styles.level,
                {
                  borderColor: filled ? color : colors.line,
                  backgroundColor: selected ? color : filled ? `${color}33` : colors.card,
                },
              ]}>
              <AppText font="extrabold" size={13} color={selected ? DARK_INK : colors.muted}>
                {n}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.scale}>
        <AppText size={13} tone="muted">
          {LEVEL_MIN} · muy bajo
        </AppText>
        <AppText size={13} tone="muted">
          {LEVEL_MAX} · muy alto
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { paddingVertical: 12, borderBottomWidth: 1.5, borderStyle: 'dashed' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 },
  label: { flex: 1 },
  levels: { flexDirection: 'row', gap: 4, marginTop: 6 },
  level: {
    flex: 1,
    aspectRatio: 1,
    maxHeight: 40,
    borderRadius: 999,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scale: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
});
