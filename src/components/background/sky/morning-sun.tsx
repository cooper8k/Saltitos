import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle, Defs, Line, RadialGradient, Stop } from 'react-native-svg';

import { SKY_COLORS as C } from '@/constants/sky';
import { useLoop } from '@/hooks/use-loop';

import { Face } from './face';

const SIZE = 120;
const MID = SIZE / 2;
const RAYS = Array.from({ length: 10 }, (_, i) => (i * Math.PI * 2) / 10);

/** Sol de la mañana: sube al aparecer, sus rayos giran despacio y flota suavemente. */
export function MorningSun() {
  const spin = useLoop(40_000, { yoyo: false, linear: true });
  const float = useLoop(3_000);
  const rise = useSharedValue(30);

  useEffect(() => {
    rise.value = withTiming(0, { duration: 1400, easing: Easing.out(Easing.cubic) });
  }, [rise]);

  const bodyStyle = useAnimatedStyle(() => ({ transform: [{ translateY: rise.value - 4 * float.value }] }));
  const raysStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value * 360}deg` }] }));

  return (
    <Animated.View style={[styles.box, bodyStyle]}>
      <Animated.View style={[StyleSheet.absoluteFill, raysStyle]}>
        <Svg width={SIZE} height={SIZE}>
          {RAYS.map((a, i) => (
            <Line
              key={i}
              x1={MID + Math.cos(a) * 36}
              y1={MID + Math.sin(a) * 36}
              x2={MID + Math.cos(a) * 46}
              y2={MID + Math.sin(a) * 46}
              stroke={C.sunRays}
              strokeWidth={4}
              strokeLinecap="round"
            />
          ))}
        </Svg>
      </Animated.View>
      <View style={StyleSheet.absoluteFill}>
        <Svg width={SIZE} height={SIZE}>
          <Defs>
            <RadialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
              <Stop offset="0.45" stopColor={C.sunGlow} stopOpacity={0.9} />
              <Stop offset="1" stopColor={C.sunGlow} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          <Circle cx={MID} cy={MID} r={MID} fill="url(#sunGlow)" />
          <Circle cx={MID} cy={MID} r={28} fill={C.sun} />
          <Face cx={MID} cy={MID + 2} />
        </Svg>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: { width: SIZE, height: SIZE },
});
