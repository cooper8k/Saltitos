import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { IconButton } from '@/components/ui/icon-button';
import { Layout } from '@/constants/layout';
import { useAppTheme } from '@/context/app-theme';

type Props = {
  name: string;
  color: string;
  onPress: () => void;
  /** Sin `onRemove` no se muestra la ✕ (p. ej. si es el único parámetro). */
  onRemove?: () => void;
};

/** Parámetro como un selector: se toca para elegir otra opción, con ✕ para quitarlo. */
export function ParamRow({ name, color, onPress, onRemove }: Props) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${name}. Toca para cambiar`}
        onPress={onPress}
        style={({ pressed }) => [
          styles.select,
          { borderColor: colors.line, backgroundColor: colors.background },
          pressed && styles.pressed,
        ]}>
        <AppText size={17} numberOfLines={1} style={styles.name}>
          {name}
        </AppText>
        <AppText size={16} tone="muted">
          ▾
        </AppText>
      </Pressable>
      {onRemove && (
        <IconButton accessibilityLabel={`Quitar ${name}`} onPress={onRemove}>
          ✕
        </IconButton>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 6 },
  dot: { width: 22, height: 22, borderRadius: 11 },
  select: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 48,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderRadius: Layout.radius.lg,
  },
  name: { flex: 1 },
  pressed: { opacity: 0.75 },
});
