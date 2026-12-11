import { StyleSheet, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated';

import { SKY_COLORS as C } from '@/constants/sky';
import { useAppTheme } from '@/context/app-theme';
import { useLoop } from '@/hooks/use-loop';

import { Doodle } from '../doodles';

/** Estrellas de la noche: [left %, top px, tamaño, retraso ms]. */
const STARS: [`${number}%`, number, number, number][] = [
  ['8%', 40, 12, 0],
  ['22%', 92, 9, 900],
  ['38%', 30, 10, 400],
  ['52%', 120, 8, 1500],
  ['64%', 56, 11, 700],
  ['90%', 150, 10, 1200],
  ['14%', 170, 8, 300],
  ['46%', 200, 9, 1800],
];

function Star({ left, top, size, delay }: { left: `${number}%`; top: number; size: number; delay: number }) {
  const { isDark } = useAppTheme();
  const t = useLoop(1_600, { delay });
  const style = useAnimatedStyle(() => ({
    opacity: interpolate(t.value, [0, 1], [0.35, 1]),
    transform: [{ scale: interpolate(t.value, [0, 1], [0.8, 1.15]) }],
  }));
  return (
    <Animated.View style={[styles.star, { left, top }, style]}>
      <Doodle kind="sparkle" size={size} color={isDark ? C.star : C.starLight} />
    </Animated.View>
  );
}

export function TwinklingStars() {
  return (
    <View style={StyleSheet.absoluteFill}>
      {STARS.map(([left, top, size, delay], i) => (
        <Star key={i} left={left} top={top} size={size} delay={delay} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  star: { position: 'absolute' },
});
