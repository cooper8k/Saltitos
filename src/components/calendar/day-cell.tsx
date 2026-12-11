import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { useAppTheme } from '@/context/app-theme';
import { mixColors } from '@/lib/color';
import { formatLongDate, formatNumber } from '@/lib/format';

/** Desde este promedio el fondo es oscuro y el texto pasa a tinta fija. */
const HIGH_AVG = 6.5;
const HIGH_TEXT = '#2a1833';

type Props = {
  dateKey: string;
  day: number;
  average: number | null;
  isToday: boolean;
  disabled: boolean;
  onPress: (dateKey: string) => void;
};

export const DayCell = memo(function DayCell({ dateKey, day, average, isToday, disabled, onPress }: Props) {
  const { colors } = useAppTheme();
  const bg = mixColors(colors.heat, colors.card, average ? Math.round(average * 9) : 0);
  const textColor = average != null && average >= HIGH_AVG ? HIGH_TEXT : colors.ink;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${formatLongDate(dateKey)}${average ? `, promedio ${formatNumber(average)}` : ''}`}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => onPress(dateKey)}
      style={({ pressed }) => [
        styles.cell,
        {
          backgroundColor: bg,
          borderColor: isToday ? colors.accent : colors.line,
          borderWidth: isToday ? 2.5 : 1.5,
        },
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      <AppText font="extrabold" size={15} color={textColor} style={styles.text}>
        {day}
      </AppText>
      {average ? (
        <AppText size={12} color={textColor} style={[styles.text, styles.avg]}>
          {formatNumber(average)}
        </AppText>
      ) : null}
    </Pressable>
  );
});

/** Hueco vacío para alinear el primer día del mes. */
export function EmptyCell() {
  return <View style={styles.cell} />;
}

const styles = StyleSheet.create({
  cell: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { lineHeight: 17 },
  avg: { opacity: 0.85 },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.75 },
});
