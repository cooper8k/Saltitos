import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { useAppTheme } from '@/context/app-theme';

import { AppText } from './app-text';

type Props = {
  onPress: () => void;
  accessibilityLabel: string;
  disabled?: boolean;
  /** Texto corto (p. ej. "‹") o un ícono. */
  children: ReactNode;
};

/** Botón redondo de 44 px. */
export function IconButton({ onPress, accessibilityLabel, disabled, children }: Props) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        styles.button,
        { borderColor: colors.line, backgroundColor: colors.card },
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      {typeof children === 'string' ? (
        <AppText size={22} style={styles.glyph}>
          {children}
        </AppText>
      ) : (
        children
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: { marginTop: -2 },
  disabled: { opacity: 0.35 },
  pressed: { opacity: 0.7 },
});
