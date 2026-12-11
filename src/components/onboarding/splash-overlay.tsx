import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  FadeOut,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { PetDrawing } from '@/components/pet/pet-drawing';
import { AppText } from '@/components/ui/app-text';
import { GradientFill } from '@/components/ui/gradient-fill';
import { SPLASH } from '@/constants/layout';
import { STAGE } from '@/constants/pet';
import { useAppData } from '@/context/app-data';
import { useAppTheme } from '@/context/app-theme';
import { usePet } from '@/hooks/use-pet';
import { mixColors } from '@/lib/color';

const HOP_MS = 900;
const GROW_MS = 2600;
const PET_WIDTH = 140;

/** Pantalla de carga: Saltitos salta y crece hasta su etapa actual mientras se llena la barra. */
export function SplashOverlay() {
  const { colors } = useAppTheme();
  const { stage } = usePet();
  const { state } = useAppData();
  const [grown, setGrown] = useState(false);

  const hop = useSharedValue(0);
  const grow = useSharedValue(0);

  useEffect(() => {
    hop.value = withRepeat(withTiming(1, { duration: HOP_MS, easing: Easing.bezier(0.33, 0, 0.4, 1) }), -1);
    grow.value = withTiming(1, { duration: GROW_MS, easing: Easing.bezier(0.3, 0.6, 0.4, 1) });
    const t = setTimeout(() => setGrown(true), SPLASH.growUp);
    return () => clearTimeout(t);
  }, [hop, grow]);

  // Salto: aplastado → estirado → arriba (girando) → aterriza.
  const bunnyStyle = useAnimatedStyle(() => {
    const p = hop.value;
    return {
      transform: [
        { translateY: interpolate(p, [0, 0.18, 0.5, 0.82, 1], [0, 0, -90, 0, 0]) },
        { rotate: `${interpolate(p, [0, 0.18, 0.5, 0.82, 1], [0, 0, -8, 0, 0])}deg` },
        { scaleX: interpolate(p, [0, 0.18, 0.5, 0.82, 1], [1.1, 0.94, 1, 1, 1.1]) },
        { scaleY: interpolate(p, [0, 0.18, 0.5, 0.82, 1], [0.88, 1.08, 1, 1, 0.88]) },
      ],
    };
  });
  const growStyle = useAnimatedStyle(() => ({ transform: [{ scale: interpolate(grow.value, [0, 1], [0.42, 1]) }] }));
  const shadowStyle = useAnimatedStyle(() => {
    const k = 1 - Math.abs(hop.value - 0.5) * 2; // 0 en el suelo, 1 en lo alto
    return { opacity: interpolate(k, [0, 1], [0.22, 0.08]), transform: [{ scaleX: interpolate(k, [0, 1], [1, 0.5]) }] };
  });
  const loaderStyle = useAnimatedStyle(() => ({ transform: [{ scaleX: grow.value }] }));

  return (
    <Animated.View
      exiting={FadeOut.duration(SPLASH.fadeOut)}
      accessibilityRole="progressbar"
      accessibilityLabel="Cargando Saltitos"
      style={[styles.root, { backgroundColor: colors.background }]}>
      <GradientFill direction="diagonal" from={mixColors(colors.heat, colors.background, 30)} to={colors.background} />

      <View style={styles.hopper}>
        <Animated.View style={[styles.shadow, { backgroundColor: colors.button }, shadowStyle]} />
        <Animated.View style={[styles.origin, growStyle]}>
          <Animated.View style={[styles.origin, bunnyStyle]}>
            <PetDrawing
              species={state.avatar ?? 'bunny'}
              stage={grown ? Math.max(STAGE.adult, stage) : STAGE.baby}
              width={PET_WIDTH}
            />
          </Animated.View>
        </Animated.View>
      </View>

      <AppText font="hand" size={62} style={styles.name}>
        Saltitos
      </AppText>
      <View style={[styles.loader, { backgroundColor: colors.line }]}>
        <Animated.View style={[styles.loaderFill, loaderStyle]}>
          <GradientFill from={colors.accent} to={colors.heat} />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFill, zIndex: 30, alignItems: 'center', justifyContent: 'center' },
  hopper: { width: 160, height: 270, alignItems: 'center', justifyContent: 'flex-end' },
  origin: { transformOrigin: 'bottom' },
  shadow: { position: 'absolute', bottom: -8, width: 120, height: 16, borderRadius: 999 },
  name: { marginTop: 22 },
  loader: { marginTop: 14, width: 150, height: 6, borderRadius: 3, overflow: 'hidden' },
  loaderFill: { height: '100%', width: '100%', transformOrigin: 'left' },
});
