import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button, ButtonRow } from '@/components/ui/button';
import { SheetHeader } from '@/components/ui/sheet-header';
import { TextField } from '@/components/ui/text-field';
import { Layout } from '@/constants/layout';
import { NAME_MAX_LENGTH } from '@/constants/params';
import { useAppData } from '@/context/app-data';
import { useAppTheme } from '@/context/app-theme';
import { useSheets } from '@/context/sheets';
import { useToast } from '@/context/toast';
import { mixColors } from '@/lib/color';
import { confirmAction } from '@/lib/confirm';
import { formatDayMonth } from '@/lib/format';
import { MAX_NAME_CHANGES_PER_YEAR, nameChangeStatus } from '@/lib/name-changes';

const timesText = (n: number) => (n === 1 ? '1 vez' : `${n} veces`);

/** Cambiar el nombre: máximo 3 veces al año, con advertencia y confirmación. */
export function ChangeNameSheet() {
  const { state, today, changeName } = useAppData();
  const { colors } = useAppTheme();
  const { close } = useSheets();
  const toast = useToast();
  const [value, setValue] = useState('');
  const { remaining, resetsOn } = nameChangeStatus(state.nameChanges, today);
  const clean = value.trim();
  const canSubmit = !!clean && clean !== state.name;

  const submit = () => {
    if (!canSubmit) return;
    const left = remaining - 1;
    confirmAction({
      title: '¿Cambiar tu nombre?',
      message:
        `Pasarás de "${state.name}" a "${clean}".\n\n` +
        (left > 0
          ? `Después te quedará${left === 1 ? '' : 'n'} ${timesText(left)} para cambiarlo este año.`
          : `Es tu último cambio del año: no podrás volver a cambiarlo hasta el ${formatDayMonth(resetsOn)}.`),
      confirmText: 'Sí, cambiar',
      destructive: left === 0,
      onConfirm: () => {
        if (changeName(clean)) {
          close();
          toast(`¡Listo, ${clean}! 🐰`);
        }
      },
    });
  };

  const warningBg = mixColors(colors.accent, colors.card, 28);

  if (remaining === 0) {
    return (
      <>
        <SheetHeader title="Cambiar nombre" />
        <View style={[styles.notice, { backgroundColor: warningBg }]}>
          <AppText font="bold">Ya usaste tus {MAX_NAME_CHANGES_PER_YEAR} cambios de este año.</AppText>
          <AppText size={15} style={styles.noticeText}>
            Podrás cambiar tu nombre otra vez desde el {formatDayMonth(resetsOn)} de {resetsOn.getFullYear()}.
          </AppText>
        </View>
        <ButtonRow>
          <Button label="Entendido" variant="primary" grow onPress={close} />
        </ButtonRow>
      </>
    );
  }

  return (
    <>
      <SheetHeader title="Cambiar nombre" subtitle={`Ahora te decimos "${state.name}"`} />
      <View style={[styles.notice, { backgroundColor: warningBg }]}>
        <AppText font="bold">⚠️ Piénsalo con calma</AppText>
        <AppText size={15} style={styles.noticeText}>
          Solo puedes cambiar tu nombre {MAX_NAME_CHANGES_PER_YEAR} veces al año. Te{' '}
          {remaining === 1 ? 'queda' : 'quedan'} <AppText font="extrabold" size={15}>{timesText(remaining)}</AppText>{' '}
          este año.
        </AppText>
      </View>

      <AppText font="extrabold" style={styles.label}>
        Nuevo nombre
      </AppText>
      <View style={styles.inputRow}>
        <TextField
          value={value}
          onChangeText={setValue}
          maxLength={NAME_MAX_LENGTH}
          placeholder="Tu nombre o apodo"
          returnKeyType="done"
          onSubmitEditing={submit}
          accessibilityLabel="Nuevo nombre"
        />
      </View>

      <ButtonRow>
        {canSubmit ? <Button label="Cambiar nombre" variant="primary" grow onPress={submit} /> : null}
        <Button label="Cancelar" grow={!canSubmit} onPress={close} />
      </ButtonRow>
    </>
  );
}

const styles = StyleSheet.create({
  notice: { padding: 14, borderRadius: Layout.radius.lg, marginBottom: 14, marginTop: 4 },
  noticeText: { marginTop: 4 },
  label: { marginBottom: 6 },
  inputRow: { flexDirection: 'row' },
});
