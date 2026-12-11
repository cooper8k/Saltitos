import { useEffect } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { STAGE } from '@/constants/pet';
import type { AvatarId } from '@/types';

import { PetDrawing } from './pet-drawing';
import { petWidthForStage } from './pet-shapes';

type Props = { species: AvatarId; stage: number; width?: number };

/** La mascota en la tarjeta de racha: da saltitos si está despierto, respira si duerme. */
export function AnimatedPet({ species, stage, width }: Props) {
  const reduceMotion = useReducedMotion();
  const t = useSharedValue(0);
  const awake = stage !== STAGE.sleeping;

  useEffect(() => {
    if (reduceMotion) return;
    const ease = Easing.inOut(Easing.ease);
    t.value = 0;
    t.value = awake
      ? // bob: sube en el 30 % del ciclo y queda quieto hasta el final (1,6 s)
        withRepeat(
          withSequence(
            withTiming(1, { duration: 480, easing: ease }),
            withTiming(0, { duration: 480, easing: ease }),
            withTiming(0, { duration: 640 }),
          ),
          -1,
        )
      : // respiración (3 s)
        withRepeat(withTiming(1, { duration: 1500, easing: ease }), -1, true);
  }, [awake, reduceMotion, t]);

  const style = useAnimatedStyle(() =>
    awake
      ? { transform: [{ translateY: -14 * t.value }, { rotate: `${-4 * t.value}deg` }] }
      : { transform: [{ scaleX: 1 + 0.03 * t.value }, { scaleY: 1 - 0.03 * t.value }] },
  );

  return (
    <Animated.View style={[{ transformOrigin: 'bottom' }, style]}>
      <PetDrawing species={species} stage={stage} width={width ?? petWidthForStage(stage)} />
    </Animated.View>
  );
}
