import { StyleSheet, View } from 'react-native';

import { PetDrawing } from '@/components/pet/pet-drawing';
import { avatarInfo } from '@/constants/avatars';
import { STAGE } from '@/constants/pet';
import type { AvatarId } from '@/types';

type Props = {
  id: AvatarId;
  size: number;
};

/** Carita del animalito en un círculo pastel: el mismo dibujo que la mascota, recortado. */
export function AnimalAvatar({ id, size }: Props) {
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: avatarInfo(id).background },
      ]}>
      <PetDrawing species={id} stage={STAGE.adult} width={size} crop="face" />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { overflow: 'hidden' },
});
