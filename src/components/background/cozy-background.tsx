import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Pattern, Rect } from 'react-native-svg';

import { useAppTheme } from '@/context/app-theme';
import { mixColors } from '@/lib/color';

import { Doodle, type DoodleKind } from './doodles';
import { SkyScene } from './sky/sky-scene';

const DOT_SPACING = 22;

type Tone = 'heat' | 'accent';

/** Dibujitos repartidos por los bordes para no competir con el contenido. */
const DOODLES: { kind: DoodleKind; top: `${number}%`; left: `${number}%`; size: number; tone: Tone; rotate?: number }[] = [
  { kind: 'cloud', top: '15%', left: '34%', size: 54, tone: 'heat' },
  { kind: 'sparkle', top: '11%', left: '88%', size: 16, tone: 'accent' },
  { kind: 'heart', top: '17%', left: '3%', size: 16, tone: 'accent', rotate: -14 },
  { kind: 'sparkle', top: '29%', left: '93%', size: 12, tone: 'heat' },
  { kind: 'cloud', top: '40%', left: '-6%', size: 64, tone: 'accent' },
  { kind: 'heart', top: '51%', left: '91%', size: 14, tone: 'heat', rotate: 12 },
  { kind: 'sparkle', top: '62%', left: '4%', size: 14, tone: 'heat' },
  { kind: 'cloud', top: '72%', left: '80%', size: 58, tone: 'heat' },
  { kind: 'heart', top: '84%', left: '8%', size: 18, tone: 'accent', rotate: 8 },
  { kind: 'sparkle', top: '92%', left: '56%', size: 13, tone: 'accent' },
];

/** Intensidad de los puntos del papel y de los dibujitos. */
const LOOK = {
  light: { dots: 0.6, doodles: 0.4 },
  dark: { dots: 0.2, doodles: 0.08 },
};

/**
 * Fondo tierno y relajante: un solo color parejo de arriba a abajo,
 * papel punteado, dibujitos pastel y el cielo según la hora.
 */
export function CozyBackground() {
  const { colors, isDark } = useAppTheme();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const look = LOOK[isDark ? 'dark' : 'light'];

  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.background }]} pointerEvents="none">
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <Pattern id={`dots${uid}`} width={DOT_SPACING} height={DOT_SPACING} patternUnits="userSpaceOnUse">
            <Circle cx={DOT_SPACING / 2} cy={DOT_SPACING / 2} r={1.3} fill={mixColors(colors.heat, colors.grid, 35)} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#dots${uid})`} opacity={look.dots} />
      </Svg>

      <SkyScene />

      {DOODLES.map((d, i) => (
        <View
          key={i}
          style={[
            styles.doodle,
            { top: d.top, left: d.left, opacity: look.doodles, transform: [{ rotate: `${d.rotate ?? 0}deg` }] },
          ]}>
          <Doodle kind={d.kind} size={d.size} color={colors[d.tone]} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  doodle: { position: 'absolute' },
});
