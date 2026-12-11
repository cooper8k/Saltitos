import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { GradientFill } from '@/components/ui/gradient-fill';
import { ProgressBar } from '@/components/ui/progress-bar';
import { Layout } from '@/constants/layout';
import { stageTitle } from '@/constants/pet';
import { useAppData } from '@/context/app-data';
import { useAppTheme } from '@/context/app-theme';
import { usePet } from '@/hooks/use-pet';
import { mixColors } from '@/lib/color';
import { formatDayMonth, pluralDays } from '@/lib/format';

import { AnimatedPet } from './animated-pet';

/** Tarjeta de racha con la mascota (el animalito elegido), que crece y gana ropa. */
export function PetCard() {
  const { colors } = useAppTheme();
  const { state, today } = useAppData();
  const species = state.avatar ?? 'bunny';
  const { width } = useWindowDimensions();
  const { count, registeredToday, stage, next, progress, daysLeft } = usePet();

  const nextText = next
    ? `Faltan ${pluralDays(daysLeft)} para ${next.prize}`
    : '¡Saltitos ya tiene todo su ropero!';
  const hint = registeredToday
    ? `Te registraste el ${formatDayMonth(today)}.`
    : count
      ? 'Registra hoy para no perder la racha.'
      : 'Registra hoy para despertar a Saltitos.';

  return (
    <Card style={styles.card}>
      <GradientFill
        direction="diagonal"
        from={mixColors(colors.accent, colors.card, 16)}
        to={mixColors(colors.heat, colors.card, 24)}
      />
      <View style={[styles.stage, { width: width <= 360 ? 104 : 132 }]}>
        <View style={[styles.floor, { backgroundColor: colors.button }]} />
        <AnimatedPet species={species} stage={stage} />
      </View>
      <View style={styles.info}>
        <AppText font="hand" size={32}>
          {count ? `Racha de ${pluralDays(count)}` : 'Sin racha'}
        </AppText>
        <AppText size={15} style={styles.line}>
          Saltitos: <AppText font="extrabold" size={15}>{stageTitle(stage, species)}</AppText>
        </AppText>
        <ProgressBar value={progress} />
        <AppText size={13} tone="muted" style={styles.small}>
          {nextText}
        </AppText>
        <AppText size={13} tone="muted" style={styles.small}>
          {hint}
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, borderRadius: Layout.radius.card },
  stage: { height: 164, alignItems: 'center', justifyContent: 'flex-end' },
  floor: {
    position: 'absolute',
    bottom: -4,
    width: '80%',
    height: 10,
    borderRadius: 999,
    opacity: 0.18,
  },
  info: { flex: 1 },
  line: { marginTop: 2, marginBottom: 8 },
  small: { marginTop: 6 },
});
