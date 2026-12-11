import { StyleSheet, View, type ViewProps } from 'react-native';

import { Layout } from '@/constants/layout';
import { useAppTheme } from '@/context/app-theme';
import { withAlpha } from '@/lib/color';

/** Tarjeta clara con borde suave y una sombra difusa del color de la paleta. */
export function Card({ style, ...rest }: ViewProps) {
  const { colors, isDark } = useAppTheme();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.line,
          boxShadow: isDark ? undefined : `0 6px 16px ${withAlpha(colors.heat, 0.22)}`,
        },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1.5,
    borderRadius: Layout.radius.card,
    padding: 16,
    marginTop: 14,
    overflow: 'hidden',
  },
});
