import { StyleSheet } from 'react-native';

import { ProfileCard } from '@/components/avatar/profile-card';
import { Screen } from '@/components/layout/screen';
import { ParamRow } from '@/components/params/param-row';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { LEVEL_MAX, LEVEL_MIN, MAX_PARAMS, MIN_PARAMS, paramColor } from '@/constants/params';
import { useAppData } from '@/context/app-data';
import { useSheets } from '@/context/sheets';
import { confirmAction } from '@/lib/confirm';

export default function ParamsScreen() {
  const { state, removeParam } = useAppData();
  const { openParamPicker } = useSheets();
  const canRemove = state.params.length > MIN_PARAMS;
  const canAdd = state.params.length < MAX_PARAMS;

  const confirmRemove = (index: number) =>
    confirmAction({
      title: 'Quitar parámetro',
      message: `¿Quitar "${state.params[index].name}"? Dejará de aparecer en el registro y los gráficos.`,
      confirmText: 'Quitar',
      destructive: true,
      onConfirm: () => removeParam(index),
    });

  return (
    <Screen title="Parámetros">
      <ProfileCard />

      <Card>
        <AppText font="hand" size={30}>
          Qué quieres seguir
        </AppText>
        <AppText size={15} tone="muted" style={styles.help}>
          Toca un parámetro para elegir otro. Se miden de nivel {LEVEL_MIN} a nivel {LEVEL_MAX}.
        </AppText>
        {state.params.map((p, i) => (
          <ParamRow
            key={p.id}
            name={p.name}
            color={paramColor(i)}
            onPress={() => openParamPicker(i)}
            onRemove={canRemove ? () => confirmRemove(i) : undefined}
          />
        ))}
        {canAdd ? (
          <Button label="+ Agregar parámetro" variant="secondary" onPress={() => openParamPicker()} style={styles.add} />
        ) : (
          <AppText size={13} tone="muted" align="center" style={styles.help}>
            Llegaste al máximo de {MAX_PARAMS} parámetros.
          </AppText>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  help: { marginTop: 6, marginBottom: 4 },
  add: { marginTop: 10, borderStyle: 'dashed' },
});
