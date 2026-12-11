import { useId, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop, Text } from 'react-native-svg';

import { Fonts } from '@/constants/fonts';
import { LEVEL_MAX, LEVEL_MIN } from '@/constants/params';
import { useAppTheme } from '@/context/app-theme';
import type { ChartSeries } from '@/lib/stats';

const HEIGHT = 170;
const PAD = { left: 28, right: 12, top: 12, bottom: 26 };
const GUIDES = [1, 5, 10];

type Props = ChartSeries & {
  /** Color pastel (área y relleno de los puntos). */
  color: string;
  /** Color de la línea; por defecto, el mismo `color`. */
  lineColor?: string;
  /** Muchos puntos (mes): etiquetas salteadas y puntos más chicos. */
  dense?: boolean;
};

/** Línea de nivel 1–10 con área pastel debajo. Los días sin registro cortan la línea. */
export function LineChart({ labels, values, color, lineColor = color, dense }: Props) {
  const { colors } = useAppTheme();
  const [width, setWidth] = useState(0);
  const gradientId = `area${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  const n = values.length;
  const x = (i: number) => PAD.left + (n < 2 ? 0 : i / (n - 1)) * (width - PAD.left - PAD.right);
  const y = (v: number) =>
    PAD.top + ((LEVEL_MAX - v) / (LEVEL_MAX - LEVEL_MIN)) * (HEIGHT - PAD.top - PAD.bottom);

  const step = width < 340 ? 10 : 5;
  const showLabel = (i: number) => !dense || i === 0 || (i + 1) % step === 0;

  // Tramos continuos (un día sin registro corta la línea).
  const segments: { i: number; v: number }[][] = [];
  values.forEach((v, i) => {
    if (v == null) return void segments.push([]);
    if (!segments.length) segments.push([]);
    segments[segments.length - 1].push({ i, v });
  });
  const pt = (p: { i: number; v: number }) => `${x(p.i).toFixed(1)} ${y(p.v).toFixed(1)}`;
  const base = y(LEVEL_MIN).toFixed(1);
  const filled = segments.filter((s) => s.length);
  const path = filled.map((s) => s.map((p, k) => `${k ? 'L' : 'M'}${pt(p)}`).join('')).join('');
  const area = filled
    .filter((s) => s.length > 1)
    .map((s) => `M${x(s[0].i).toFixed(1)} ${base}${s.map((p) => `L${pt(p)}`).join('')}L${x(s[s.length - 1].i).toFixed(1)} ${base}Z`)
    .join('');
  const hasData = values.some((v) => v != null);

  return (
    <View style={styles.box} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {width > 0 && (
        <Svg width={width} height={HEIGHT}>
          {GUIDES.map((v) => (
            <Line key={`g${v}`} x1={PAD.left} x2={width - PAD.right} y1={y(v)} y2={y(v)} stroke={colors.line} strokeWidth={1.5} />
          ))}
          {GUIDES.map((v) => (
            <Text key={`t${v}`} x={PAD.left - 8} y={y(v) + 4} textAnchor="end" fontSize={12} fontFamily={Fonts.body} fill={colors.muted}>
              {v}
            </Text>
          ))}
          {labels.map((l, i) =>
            showLabel(i) ? (
              <Text key={`x${i}`} x={x(i)} y={HEIGHT - 6} textAnchor="middle" fontSize={12} fontFamily={Fonts.body} fill={colors.muted}>
                {l}
              </Text>
            ) : null,
          )}
          <Defs>
            <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color} stopOpacity={0.5} />
              <Stop offset="1" stopColor={color} stopOpacity={0.05} />
            </LinearGradient>
          </Defs>
          {area ? <Path d={area} fill={`url(#${gradientId})`} /> : null}
          {path ? <Path d={path} fill="none" stroke={lineColor} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" /> : null}
          {values.map((v, i) =>
            v == null ? null : (
              <Circle key={`p${i}`} cx={x(i)} cy={y(v)} r={dense ? 3 : 5} fill={color} stroke={colors.card} strokeWidth={2} />
            ),
          )}
          {!hasData && (
            <Text x={width / 2} y={HEIGHT / 2} textAnchor="middle" fontSize={14} fontFamily={Fonts.body} fill={colors.muted}>
              Sin registros en este período
            </Text>
          )}
        </Svg>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { height: HEIGHT },
});
