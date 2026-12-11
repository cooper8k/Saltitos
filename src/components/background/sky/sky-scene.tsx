import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SKY_HEIGHT } from '@/constants/sky';
import { useDayPhase } from '@/hooks/use-day-phase';

import { Moon } from './moon';
import { MorningSun } from './morning-sun';
import { SunsetSun } from './sunset-sun';
import { TwinklingStars } from './twinkling-stars';

/**
 * Astro en la parte superior según la hora (sin teñir el fondo):
 * sol saliendo (6–12), atardecer (13–19) y luna con estrellas (20–5).
 */
export function SkyScene() {
  const phase = useDayPhase();
  const insets = useSafeAreaInsets();

  return (
    <Animated.View key={phase} entering={FadeIn.duration(800)} style={styles.root} pointerEvents="none">
      {phase === 'night' && <TwinklingStars />}

      {/* El astro va arriba, entre el título y el botón de ajustes. */}
      <View style={[styles.body, { top: insets.top + (phase === 'sunset' ? 4 : 0) }]}>
        {phase === 'morning' && <MorningSun />}
        {phase === 'sunset' && <SunsetSun />}
        {phase === 'night' && <Moon />}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { position: 'absolute', top: 0, left: 0, right: 0, height: SKY_HEIGHT },
  body: { position: 'absolute', right: '16%' },
});
