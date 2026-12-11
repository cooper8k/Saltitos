import { StyleSheet } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Layout } from '@/constants/layout';
import { useAppTheme } from '@/context/app-theme';

import { AppText } from './app-text';

export function Toast({ message }: { message: string }) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <Animated.View
      entering={FadeInUp.duration(300)}
      exiting={FadeOutUp.duration(200)}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      pointerEvents="none"
      style={[
        styles.toast,
        { top: insets.top + 16, backgroundColor: colors.button, boxShadow: `0 4px 0 ${colors.accent}` },
      ]}>
      <AppText font="extrabold" align="center" color={colors.buttonText}>
        {message}
      </AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    alignSelf: 'center',
    maxWidth: '90%',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: Layout.radius.lg,
    zIndex: 40,
  },
});
