import { Circle, G, Path } from 'react-native-svg';

import { SKY_COLORS as C } from '@/constants/sky';

type Props = {
  cx: number;
  cy: number;
  /** Escala respecto a una cara de 1 (pensada para un círculo de radio ~26). */
  scale?: number;
  /** Ojos cerrados (dormido / relajado) en vez de abiertos. */
  sleepy?: boolean;
  /** Sin sonrisa (la luna duerme). */
  noMouth?: boolean;
};

/** Carita tierna para el sol y la luna. */
export function Face({ cx, cy, scale = 1, sleepy, noMouth }: Props) {
  return (
    <G transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {sleepy ? (
        <>
          <Path d="M-11 -3q3 3 6 0" stroke={C.face} strokeWidth={2} fill="none" strokeLinecap="round" />
          <Path d="M5 -3q3 3 6 0" stroke={C.face} strokeWidth={2} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <Circle cx={-8} cy={-3} r={2.4} fill={C.face} />
          <Circle cx={8} cy={-3} r={2.4} fill={C.face} />
        </>
      )}
      {!noMouth && <Path d="M-4 4q4 4 8 0" stroke={C.face} strokeWidth={2} fill="none" strokeLinecap="round" />}
      <Circle cx={-13} cy={4} r={3.5} fill={C.blush} opacity={0.7} />
      <Circle cx={13} cy={4} r={3.5} fill={C.blush} opacity={0.7} />
    </G>
  );
}
