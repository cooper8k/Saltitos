import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, RadialGradient, Stop } from 'react-native-svg';

import { SKY_COLORS as C } from '@/constants/sky';
import { useLoop } from '@/hooks/use-loop';

import { Doodle } from '../doodles';
import { Face } from './face';

const W = 150;
const H = 120;
const CX = W / 2;
const CY = 64;

/** Sol del atardecer: grande, durazno-rosa, medio escondido entre nubes que se mecen. */
export function SunsetSun() {
  const float = useLoop(4_000);
  const drift = useLoop(6_000);

  const sunStyle = useAnimatedStyle(() => ({ transform: [{ translateY: 3 * float.value }] }));
  const cloudStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -8 + 16 * drift.value }] }));

  return (
    <View style={styles.box}>
      <Animated.View style={[StyleSheet.absoluteFill, sunStyle]}>
        <Svg width={W} height={H}>
          <Defs>
            <RadialGradient id="sunsetGlow" cx="50%" cy="53%" r="50%">
              <Stop offset="0.4" stopColor={C.sunsetGlow} stopOpacity={0.8} />
              <Stop offset="1" stopColor={C.sunsetGlow} stopOpacity={0} />
            </RadialGradient>
            <LinearGradient id="sunsetBody" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={C.sunsetTop} />
              <Stop offset="1" stopColor={C.sunsetBottom} />
            </LinearGradient>
          </Defs>
          <Circle cx={CX} cy={CY} r={60} fill="url(#sunsetGlow)" />
          <Circle cx={CX} cy={CY} r={34} fill="url(#sunsetBody)" />
          <Face cx={CX} cy={CY} scale={1.1} sleepy />
        </Svg>
      </Animated.View>
      <Animated.View style={[styles.clouds, cloudStyle]}>
        <View style={styles.cloudLeft}>
          <Doodle kind="cloud" size={78} color={C.cloud} />
        </View>
        <View style={styles.cloudRight}>
          <Doodle kind="cloud" size={64} color={C.cloud} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: W, height: H },
  clouds: { ...StyleSheet.absoluteFill },
  cloudLeft: { position: 'absolute', left: 6, top: 70, opacity: 0.95 },
  cloudRight: { position: 'absolute', right: 4, top: 80, opacity: 0.9 },
});
