import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { useAppData } from '@/context/app-data';
import { daysInMonth, toKey, WEEKDAY_INITIALS, weekdayMondayFirst } from '@/lib/date';
import { dayAverage } from '@/lib/stats';

import { DayCell, EmptyCell } from './day-cell';

type Props = {
  /** Primer día del mes a mostrar. */
  month: Date;
  onDayPress: (dateKey: string) => void;
};

/** Mes en una grilla de 7 columnas (lunes primero), cada día teñido por su promedio. */
export function CalendarGrid({ month, onDayPress }: Props) {
  const { state, today, todayKey } = useAppData();
  const y = month.getFullYear();
  const m = month.getMonth();

  const cells: (Date | null)[] = [
    ...Array<null>(weekdayMondayFirst(new Date(y, m, 1))).fill(null),
    ...Array.from({ length: daysInMonth(y, m) }, (_, i) => new Date(y, m, i + 1)),
  ];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));

  return (
    <View style={styles.grid}>
      <View style={styles.row}>
        {WEEKDAY_INITIALS.map((d) => (
          <AppText key={d} font="extrabold" size={13} tone="muted" align="center" style={styles.weekday}>
            {d}
          </AppText>
        ))}
      </View>
      {weeks.map((week, wi) => (
        <View key={wi} style={styles.row}>
          {week.map((date, di) => {
            if (!date) return <EmptyCell key={di} />;
            const key = toKey(date);
            return (
              <DayCell
                key={key}
                dateKey={key}
                day={date.getDate()}
                average={dayAverage(state.entries[key], state.params)}
                isToday={key === todayKey}
                disabled={date > today}
                onPress={onDayPress}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 5 },
  row: { flexDirection: 'row', gap: 5 },
  weekday: { flex: 1 },
});
