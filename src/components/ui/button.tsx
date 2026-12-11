import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Layout } from '@/constants/layout';
import { useAppTheme } from '@/context/app-theme';
import { mixColors } from '@/lib/color';

import { AppText } from './app-text';

type Variant = 'hero' | 'primary' | 'secondary' | 'danger';

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  /** Ocupa el espacio sobrante en una fila de botones. */
  grow?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, variant = 'secondary', grow, style }: Props) {
  const { colors } = useAppTheme();

  const look: Record<Variant, { bg: string; border: string; text: string; shadow?: string }> = {
    hero: { bg: colors.button, border: colors.button, text: colors.buttonText, shadow: `0 4px 0 ${colors.accent}` },
    primary: { bg: colors.button, border: colors.button, text: colors.buttonText },
    secondary: { bg: colors.card, border: colors.line, text: colors.ink },
    danger: { bg: colors.card, border: mixColors(colors.accent, colors.line, 50), text: colors.accent },
  };
  const v = look[variant];
  const hero = variant === 'hero';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        hero ? styles.hero : styles.base,
        { backgroundColor: v.bg, borderColor: v.border, boxShadow: v.shadow },
        grow && styles.grow,
        pressed && styles.pressed,
        style,
      ]}>
      <AppText font={hero ? 'extrabold' : 'bold'} size={hero ? 18 : 16} color={v.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

/** Fila de botones con separación uniforme. */
export function ButtonRow({ children }: { children: ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Layout.radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    minHeight: 56,
    marginTop: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grow: { flex: 1 },
  pressed: { opacity: 0.8, transform: [{ translateY: 1 }] },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
});
