import { useId } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

type Props = {
  from: string;
  to: string;
  /** `horizontal` (90°) o `diagonal` (135°). */
  direction?: 'horizontal' | 'diagonal';
  radius?: number;
};

/** Rellena a su contenedor con un degradado lineal (posición absoluta). */
export function GradientFill({ from, to, direction = 'horizontal', radius = 0 }: Props) {
  const id = `g${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2={direction === 'diagonal' ? '1' : '0'}>
          <Stop offset="0" stopColor={from} />
          <Stop offset="1" stopColor={to} />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" rx={radius} fill={`url(#${id})`} />
    </Svg>
  );
}
