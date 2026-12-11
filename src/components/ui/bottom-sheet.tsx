import type { ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Layout } from '@/constants/layout';
import { useAppTheme } from '@/context/app-theme';

type Props = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
};

/** Hoja que sube desde abajo sobre un velo oscuro. Tocar el velo la cierra. */
export function BottomSheet({ visible, onClose, children }: Props) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.root}>
        <Pressable style={styles.scrim} onPress={onClose} accessibilityLabel="Cerrar" />
        <Animated.View
          entering={SlideInDown.duration(220)}
          accessibilityViewIsModal
          style={[styles.panel, { backgroundColor: colors.card }]}>
          <ScrollView
            contentContainerStyle={[styles.content, { paddingBottom: Math.max(20, insets.bottom + 12) }]}
            keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end', alignItems: 'center' },
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(40,18,50,0.45)' },
  panel: {
    width: '100%',
    maxWidth: Layout.maxContentWidth,
    maxHeight: '92%',
    borderTopLeftRadius: Layout.radius.sheet,
    borderTopRightRadius: Layout.radius.sheet,
  },
  content: { paddingHorizontal: 18, paddingTop: 20 },
});
