import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AnimalAvatar } from '@/components/avatar/animal-avatar';
import { AppText } from '@/components/ui/app-text';
import { CozyBackground } from '@/components/background/cozy-background';
import { Icon } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { Layout } from '@/constants/layout';
import { useAppTheme } from '@/context/app-theme';
import { useSheets } from '@/context/sheets';
import { useKeyboardAwareScroll } from '@/hooks/use-keyboard-aware-scroll';
import type { AvatarId } from '@/types';

type Props = {
  title: string;
  subtitle?: string;
  /** Animalito a la izquierda del título (p. ej. en el saludo). */
  avatar?: AvatarId;
  children: ReactNode;
};

/** Estructura común de cada pestaña: fondo tierno, título a mano, botón de ajustes y contenido con scroll. */
export function Screen({ title, subtitle, avatar, children }: Props) {
  const { colors } = useAppTheme();
  const { openSettings } = useSheets();
  const insets = useSafeAreaInsets();
  const { scrollRef, onScroll, keyboardSpace } = useKeyboardAwareScroll();

  return (
    <View style={styles.root}>
      <CozyBackground />
      <ScrollView
        ref={scrollRef}
        onScroll={onScroll}
        scrollEventThrottle={32}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 18, paddingBottom: styles.content.paddingBottom + keyboardSpace },
        ]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag">
        <View style={styles.column}>
          <View style={styles.header}>
            {avatar && <AnimalAvatar id={avatar} size={52} />}
            <View style={styles.titles}>
              <AppText font="hand" size={titleSize(title)} numberOfLines={1}>
                {title}
              </AppText>
              {subtitle ? (
                <AppText size={14} tone="muted">
                  {subtitle}
                </AppText>
              ) : null}
            </View>
            <IconButton accessibilityLabel="Ajustes" onPress={openSettings}>
              <Icon name="gear" color={colors.ink} size={22} />
            </IconButton>
          </View>
          {children}
        </View>
      </ScrollView>
    </View>
  );
}

/** 44 px para títulos cortos; se achica con nombres largos ("Hola, " + hasta 24 letras). */
const titleSize = (title: string) => Math.max(28, Math.min(44, Math.round(44 - (title.length - 12) * 1.4)));

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: Layout.screenPadding, paddingBottom: 32, alignItems: 'center' },
  column: { width: '100%', maxWidth: Layout.maxContentWidth },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 10 },
  titles: { flex: 1 },
});
