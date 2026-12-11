import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { AVATARS } from '@/constants/avatars';
import { useAppTheme } from '@/context/app-theme';
import type { AvatarId } from '@/types';

import { AnimalAvatar } from './animal-avatar';

type Props = {
  value?: AvatarId;
  onChange: (id: AvatarId) => void;
};

/** Los 5 animalitos para elegir; el elegido se marca con un anillo. */
export function AvatarPicker({ value, onChange }: Props) {
  const { colors } = useAppTheme();
  return (
    <View accessibilityRole="radiogroup" style={styles.row}>
      {AVATARS.map((a) => {
        const selected = a.id === value;
        return (
          <Pressable
            key={a.id}
            accessibilityRole="radio"
            accessibilityLabel={a.label}
            accessibilityState={{ selected }}
            onPress={() => onChange(a.id)}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
            <View
              style={[
                styles.ring,
                { borderColor: selected ? colors.ink : 'transparent' },
                selected && styles.selected,
              ]}>
              <AnimalAvatar id={a.id} size={52} />
            </View>
            <AppText font={selected ? 'extrabold' : 'semibold'} size={12} tone={selected ? 'ink' : 'muted'}>
              {a.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 4 },
  item: { flex: 1, alignItems: 'center', gap: 4 },
  ring: { borderWidth: 2.5, borderRadius: 999, padding: 2 },
  selected: { transform: [{ scale: 1.08 }] },
  pressed: { opacity: 0.75 },
});
