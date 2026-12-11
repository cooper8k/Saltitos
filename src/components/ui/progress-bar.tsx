import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/context/app-theme';

import { GradientFill } from './gradient-fill';

type Props = {
  /** 0–100 */
  value: number;
  height?: number;
  /** Color sólido; si no se indica, usa el degradado acento → calor. */
  color?: string;
};

export function ProgressBar({ value, height = 10, color }: Props) {
  const { colors } = useAppTheme();
  const pct = `${Math.max(0, Math.min(100, value))}%` as const;
  return (
    <View style={[styles.track, { height, borderRadius: height / 2, backgroundColor: colors.line }]}>
      <View style={[styles.fill, { width: pct, borderRadius: height / 2, backgroundColor: color }]}>
        {!color && <GradientFill from={colors.accent} to={colors.heat} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: { overflow: 'hidden', alignSelf: 'stretch' },
  fill: { height: '100%', overflow: 'hidden' },
});
