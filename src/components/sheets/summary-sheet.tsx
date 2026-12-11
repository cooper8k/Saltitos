import { ParamBars } from '@/components/params/param-bars';
import { Button, ButtonRow } from '@/components/ui/button';
import { SheetHeader } from '@/components/ui/sheet-header';
import { useAppData } from '@/context/app-data';
import { useSheets } from '@/context/sheets';
import { formatLongDate, formatNumber } from '@/lib/format';
import { dayAverage } from '@/lib/stats';

/** Resumen de un día ya registrado. */
export function SummarySheet({ dateKey }: { dateKey: string }) {
  const { state } = useAppData();
  const { close, openRegister } = useSheets();
  const entry = state.entries[dateKey];

  return (
    <>
      <SheetHeader
        title="Resumen diario"
        subtitle={`${formatLongDate(dateKey)} · promedio ${formatNumber(dayAverage(entry, state.params))}`}
      />
      <ParamBars entry={entry} />
      <ButtonRow>
        <Button label="Editar" variant="primary" grow onPress={() => openRegister(dateKey)} />
        <Button label="Cerrar" onPress={close} />
      </ButtonRow>
    </>
  );
}
