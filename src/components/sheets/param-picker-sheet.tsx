import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button, ButtonRow } from '@/components/ui/button';
import { SheetHeader } from '@/components/ui/sheet-header';
import { TextField } from '@/components/ui/text-field';
import { Layout } from '@/constants/layout';
import { PARAM_NAME_MAX_LENGTH, PARAM_OPTIONS, paramColor } from '@/constants/params';
import { useAppData } from '@/context/app-data';
import { useAppTheme } from '@/context/app-theme';
import { useSheets } from '@/context/sheets';
import { mixColors } from '@/lib/color';

type Props = {
  /** Parámetro a cambiar; sin índice, se agrega uno nuevo. */
  index?: number;
};

/** Elegir qué seguir: opciones listas para tocar, o escribir una propia. */
export function ParamPickerSheet({ index }: Props) {
  const { state, setParamName, addParam } = useAppData();
  const { colors } = useAppTheme();
  const { close } = useSheets();
  const isNew = index == null;
  const current = isNew ? undefined : state.params[index]?.name;
  const color = paramColor(isNew ? state.params.length : index);
  const [custom, setCustom] = useState('');

  // Nombres que ya usan otros parámetros (para no repetirlos).
  const taken = new Set(state.params.filter((_, i) => i !== index).map((p) => p.name));

  const choose = (name: string) => {
    if (isNew) addParam(name);
    else setParamName(index, name);
    close();
  };

  return (
    <>
      <SheetHeader
        title={isNew ? 'Agregar parámetro' : 'Elige qué seguir'}
        subtitle="Toca una opción o escribe la tuya"
      />

      <View style={styles.grid}>
        {PARAM_OPTIONS.map((o) => {
          const selected = o.name === current;
          const disabled = taken.has(o.name);
          return (
            <View key={o.name} style={styles.cell}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected, disabled }}
                disabled={disabled}
                onPress={() => choose(o.name)}
                style={({ pressed }) => [
                  styles.option,
                  {
                    borderColor: selected ? color : colors.line,
                    backgroundColor: selected ? mixColors(color, colors.card, 30) : colors.card,
                    borderWidth: selected ? 2.5 : 1.5,
                  },
                  disabled && styles.disabled,
                  pressed && styles.pressed,
                ]}>
                <AppText size={18}>{o.emoji}</AppText>
                <AppText font="bold" size={14} numberOfLines={2} style={styles.optionText}>
                  {o.name}
                </AppText>
              </Pressable>
            </View>
          );
        })}
      </View>

      <AppText font="hand" size={26} style={styles.customTitle}>
        ¿Otra cosa?
      </AppText>
      <View style={styles.customRow}>
        <TextField
          value={custom}
          onChangeText={setCustom}
          maxLength={PARAM_NAME_MAX_LENGTH}
          placeholder="Escribe el nombre"
          returnKeyType="done"
          onSubmitEditing={() => custom.trim() && choose(custom)}
          accessibilityLabel="Nombre propio del parámetro"
        />
      </View>

      <ButtonRow>
        {custom.trim() ? <Button label="Usar este nombre" variant="primary" grow onPress={() => choose(custom)} /> : null}
        <Button label="Cancelar" grow={!custom.trim()} onPress={close} />
      </ButtonRow>
    </>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  cell: { width: '50%', padding: 4 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 52,
    paddingHorizontal: 10,
    borderRadius: Layout.radius.lg,
  },
  optionText: { flex: 1 },
  disabled: { opacity: 0.35 },
  pressed: { opacity: 0.75 },
  customTitle: { marginTop: 16, marginBottom: 4 },
  customRow: { flexDirection: 'row' },
});
