import Svg, { Path } from 'react-native-svg';

export type DoodleKind = 'heart' | 'sparkle' | 'cloud';

const SHAPES: Record<DoodleKind, { viewBox: string; d: string; ratio: number }> = {
  heart: {
    viewBox: '0 0 24 24',
    ratio: 1,
    d: 'M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.2 1.7-2 3.2-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z',
  },
  sparkle: {
    viewBox: '0 0 24 24',
    ratio: 1,
    d: 'M12 1C12.8 7.6 16.4 11.2 23 12 16.4 12.8 12.8 16.4 12 23 11.2 16.4 7.6 12.8 1 12 7.6 11.2 11.2 7.6 12 1Z',
  },
  cloud: {
    viewBox: '0 0 48 28',
    ratio: 28 / 48,
    d: 'M13 27h23a10 10 0 0 0 2-19.8A13 13 0 0 0 14.6 9 9 9 0 0 0 13 27z',
  },
};

type Props = { kind: DoodleKind; size: number; color: string };

/** Dibujitos tiernos para el fondo: corazón, destello y nube. */
export function Doodle({ kind, size, color }: Props) {
  const s = SHAPES[kind];
  return (
    <Svg width={size} height={size * s.ratio} viewBox={s.viewBox}>
      <Path d={s.d} fill={color} />
    </Svg>
  );
}
