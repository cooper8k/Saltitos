import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { Fonts, type FontName } from '@/constants/fonts';
import { useAppTheme } from '@/context/app-theme';
import type { ThemeColors } from '@/types';

export type AppTextProps = TextProps & {
  /** `hand` usa Caveat (títulos escritos a mano); el resto, Nunito. */
  font?: FontName;
  size?: number;
  tone?: keyof ThemeColors;
  /** Color explícito; tiene prioridad sobre `tone`. */
  color?: string;
  align?: 'left' | 'center' | 'right';
};

/**
 * Caveat es inclinada: la última letra sobresale de su caja y Android la recorta
 * (el padding no sirve porque Android recorta justo en el borde del padding).
 * Un espacio no separable al final le da lugar dentro del propio texto.
 */
const NBSP = ' ';
const needsOverhangFix = Platform.OS === 'android';

export function AppText({
  font = 'body',
  size,
  tone = 'ink',
  color,
  align,
  style,
  children,
  ...rest
}: AppTextProps) {
  const { colors } = useAppTheme();
  const isHand = font === 'hand';
  const fontSize = size ?? (isHand ? 32 : 16);
  const fixOverhang = isHand && needsOverhangFix;

  return (
    <Text
      style={[
        styles.base,
        {
          fontFamily: Fonts[font],
          fontSize,
          lineHeight: Math.round(fontSize * (isHand ? 1.1 : 1.45)),
          color: color ?? colors[tone],
          textAlign: align,
        },
        style,
      ]}
      {...rest}>
      {fixOverhang && align === 'center' ? NBSP : null}
      {children}
      {fixOverhang ? NBSP : null}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: { includeFontPadding: false },
});
