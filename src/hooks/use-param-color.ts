import { paramColor } from '@/constants/params';
import { useAppTheme } from '@/context/app-theme';
import { mixColors } from '@/lib/color';

/**
 * Color pastel de un parámetro (barras, líneas, puntos) y una versión
 * más profunda para texto, que se lee bien sobre las tarjetas claras.
 */
export function useParamColor(index: number) {
  const { colors, isDark } = useAppTheme();
  const color = paramColor(index);
  return {
    color,
    textColor: isDark ? color : mixColors(color, colors.ink, 55),
  };
}
