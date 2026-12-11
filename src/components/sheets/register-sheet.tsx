import { useState } from 'react';

import { LevelPicker } from '@/components/params/level-picker';
import { Button, ButtonRow } from '@/components/ui/button';
import { SheetHeader } from '@/components/ui/sheet-header';
import { DEFAULT_LEVEL, paramColor } from '@/constants/params';
import { stageUpMessage } from '@/constants/pet';
import { useAppData } from '@/context/app-data';
import { useSheets } from '@/context/sheets';
import { useToast } from '@/context/toast';
import { formatLongDate } from '@/lib/format';
import type { Entry } from '@/types';

/** Registro diario: un nivel de 1 a 10 por parámetro. */
export function RegisterSheet({ dateKey }: { dateKey: string }) {
  const { state, saveEntry, deleteEntry } = useAppData();
  const { close } = useSheets();
  const toast = useToast();
  const existing = state.entries[dateKey];

  const [values, setValues] = useState<Entry>(() =>
    Object.fromEntries(state.params.map((p) => [p.id, existing?.[p.id] ?? DEFAULT_LEVEL])),
  );

  const onSave = () => {
    const newStage = saveEntry(dateKey, values);
    close();
    if (newStage != null) toast(stageUpMessage(newStage, state.avatar ?? 'bunny'));
  };

  const onDelete = () => {
    deleteEntry(dateKey);
    close();
  };

  return (
    <>
      <SheetHeader title="Registro diario" subtitle={formatLongDate(dateKey)} />
      {state.params.map((p, i) => (
        <LevelPicker
          key={p.id}
          label={p.name}
          color={paramColor(i)}
          value={values[p.id]}
          onChange={(v) => setValues((prev) => ({ ...prev, [p.id]: v }))}
        />
      ))}
      <ButtonRow>
        <Button label="Guardar" variant="primary" grow onPress={onSave} />
        <Button label="Cancelar" onPress={close} />
        {existing && !state.sample && <Button label="Borrar día" variant="danger" onPress={onDelete} />}
      </ButtonRow>
    </>
  );
}
