import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Mask, RadialGradient, Rect, Stop } from 'react-native-svg';

import { SKY_COLORS as C } from '@/constants/sky';
import { useLoop } from '@/hooks/use-loop';

import { Face } from './face';

const SIZE = 110;
const MID = SIZE / 2;

/** Luna creciente dormida, con un brillo suave y un leve balanceo. */
export function Moon() {
  const sway = useLoop(5_000);
  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: -3 * sway.value }, { rotate: `${-6 + 6 * sway.value}deg` }],
  }));

  return (
    <Animated.View style={[styles.box, style]}>
      <Svg width={SIZE} height={SIZE}>
        <Defs>
          <RadialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <Stop offset="0.4" stopColor={C.moonGlow} stopOpacity={0.55} />
            <Stop offset="1" stopColor={C.moonGlow} stopOpacity={0} />
          </RadialGradient>
          {/* Media luna: el círculo completo menos otro desplazado arriba a la derecha. */}
          <Mask id="moonCut" maskUnits="userSpaceOnUse" x={0} y={0} width={SIZE} height={SIZE}>
            <Rect width={SIZE} height={SIZE} fill="#fff" />
            <Circle cx={MID + 15} cy={MID - 12} r={25} fill="#000" />
          </Mask>
        </Defs>
        <Circle cx={MID} cy={MID} r={MID} fill="url(#moonGlow)" />
        <Circle cx={MID} cy={MID} r={30} fill={C.moon} mask="url(#moonCut)" />
        <Face cx={MID - 13} cy={MID + 8} scale={0.7} sleepy noMouth />
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: { width: SIZE, height: SIZE },
});
