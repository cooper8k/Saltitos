import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { PetCard } from '@/components/pet/pet-card';
import { CalendarGrid } from '@/components/calendar/calendar-grid';
import { HeatLegend } from '@/components/calendar/heat-legend';
import { Screen } from '@/components/layout/screen';
import { ParamBars } from '@/components/params/param-bars';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { NavHeader } from '@/components/ui/nav-header';
import { useAppData } from '@/context/app-data';
import { useSheets } from '@/context/sheets';
import { addMonths, startOfMonth } from '@/lib/date';
import { formatMonthYear } from '@/lib/format';

export default function CalendarScreen() {
  const { state, today, todayKey } = useAppData();
  const { openRegister, openSummary } = useSheets();
  const [month, setMonth] = useState(() => startOfMonth(today));
  const todayEntry = state.entries[todayKey];

  const onDayPress = (key: string) => (state.entries[key] ? openSummary(key) : openRegister(key));

  return (
    <Screen
      title={state.name ? `Hola, ${state.name}` : 'Calendario'}
      subtitle={state.name ? 'Calendario' : undefined}
      avatar={state.avatar}>
      {state.sample && (
        <AppText size={13} tone="muted" style={styles.note}>
          Mostrando datos de ejemplo para probar los gráficos. Se borran solos cuando guardes tu primer registro.
        </AppText>
      )}

      <PetCard />

      <Card>
        <NavHeader
          title={formatMonthYear(month)}
          titleSize={32}
          previousLabel="Mes anterior"
          nextLabel="Mes siguiente"
          onPrevious={() => setMonth((m) => addMonths(m, -1))}
          onNext={() => setMonth((m) => addMonths(m, 1))}
          nextDisabled={addMonths(month, 1) > today}
        />
        <CalendarGrid month={month} onDayPress={onDayPress} />
        <HeatLegend />
      </Card>

      <Button
        variant="hero"
        label={todayEntry ? 'EDITAR REGISTRO' : 'REGISTRAR HOY'}
        onPress={() => openRegister(todayKey)}
      />

      <Card>
        <AppText font="hand" size={30}>
          Resumen de hoy
        </AppText>
        {todayEntry ? (
          <ParamBars entry={todayEntry} />
        ) : (
          <AppText size={15} tone="muted" style={styles.empty}>
            Todavía no registras el día de hoy. Toca “REGISTRAR HOY” para hacerlo.
          </AppText>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  note: { marginBottom: 4 },
  empty: { marginTop: 6 },
});
