import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAppData } from '@/context/app-data';
import { useAppTheme } from '@/context/app-theme';
import { useSheets } from '@/context/sheets';
import { nameChangeStatus } from '@/lib/name-changes';

import { AnimalAvatar } from './animal-avatar';

/** Tu perfil: animalito (se cambia libre) y nombre (máximo 3 cambios al año). */
export function ProfileCard() {
  const { state, today } = useAppData();
  const { colors } = useAppTheme();
  const { openAvatar, openChangeName } = useSheets();
  const { remaining } = nameChangeStatus(state.nameChanges, today);

  return (
    <Card>
      <AppText font="hand" size={30}>
        Tu perfil
      </AppText>
      <View style={styles.row}>
        <Pressable accessibilityRole="button" accessibilityLabel="Cambiar animalito" onPress={openAvatar}>
          {state.avatar && <AnimalAvatar id={state.avatar} size={72} />}
          <View style={[styles.editBadge, { backgroundColor: colors.button, borderColor: colors.card }]}>
            <AppText size={12} color={colors.buttonText}>
              ✎
            </AppText>
          </View>
        </Pressable>
        <View style={styles.info}>
          <AppText font="hand" size={34} numberOfLines={1}>
            {state.name}
          </AppText>
          <AppText size={13} tone="muted">
            {remaining > 0
              ? `Puedes cambiar tu nombre ${remaining === 1 ? '1 vez más' : `${remaining} veces más`} este año`
              : 'Ya usaste tus cambios de nombre de este año'}
          </AppText>
        </View>
      </View>
      <Button label="Cambiar nombre" onPress={openChangeName} style={styles.button} />
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8 },
  info: { flex: 1 },
  editBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: { marginTop: 14 },
});
