import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import { AvatarPicker } from '@/components/avatar/avatar-picker';
import { CozyBackground } from '@/components/background/cozy-background';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { NAME_MAX_LENGTH } from '@/constants/params';
import { useAppData } from '@/context/app-data';
import { useAppTheme } from '@/context/app-theme';
import { mixColors } from '@/lib/color';
import { MAX_NAME_CHANGES_PER_YEAR } from '@/lib/name-changes';
import type { AvatarId } from '@/types';

/**
 * Primera vez: pide nombre y animalito. Si ya hay nombre
 * (personas que usaban la app antes del avatar), solo pide el animalito.
 */
export function WelcomeOverlay() {
  const { colors } = useAppTheme();
  const { state, setName, setAvatar } = useAppData();
  const askName = !state.name;
  const [name, setNameText] = useState('');
  const [avatar, setAvatarChoice] = useState<AvatarId | undefined>(state.avatar);
  const [error, setError] = useState('');

  const submit = () => {
    if (askName && !name.trim()) return setError('Escribe cómo quieres que te digan.');
    if (!avatar) return setError('Elige tu animalito.');
    if (askName) setName(name);
    setAvatar(avatar);
  };

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.root}>
      <CozyBackground />
      <KeyboardAvoidingView behavior="padding" style={styles.flex}>
        <ScrollView contentContainerStyle={styles.center} keyboardShouldPersistTaps="handled">
          <View
            style={[
              styles.box,
              { backgroundColor: colors.card, borderColor: colors.line, boxShadow: `0 6px 0 ${colors.accent}` },
            ]}>
            <AppText font="hand" size={52}>
              {askName ? '¡Hola!' : `¡Hola, ${state.name}!`}
            </AppText>
            <AppText tone="muted" style={styles.intro}>
              {askName ? 'Antes de empezar, cuéntanos un poco de ti.' : 'Tenemos algo nuevo para ti.'}
            </AppText>

            {askName && (
              <>
                <AppText font="extrabold" style={styles.label}>
                  ¿Cómo quieres que te digan?
                </AppText>
                <View style={styles.inputRow}>
                  <TextField
                    value={name}
                    onChangeText={(t) => {
                      setNameText(t);
                      if (error) setError('');
                    }}
                    maxLength={NAME_MAX_LENGTH}
                    autoComplete="given-name"
                    placeholder="Tu nombre o apodo"
                    returnKeyType="done"
                    accessibilityLabel="¿Cómo quieres que te digan?"
                  />
                </View>
                <AppText size={13} tone="muted" style={styles.hint}>
                  Elígelo con cariño: solo podrás cambiarlo {MAX_NAME_CHANGES_PER_YEAR} veces al año.
                </AppText>
              </>
            )}

            <AppText font="extrabold" style={styles.label}>
              Elige tu animalito
            </AppText>
            <AvatarPicker
              value={avatar}
              onChange={(id) => {
                setAvatarChoice(id);
                if (error) setError('');
              }}
            />

            <AppText
              size={14}
              font="bold"
              color={mixColors(colors.accent, colors.ink, 45)}
              style={styles.error}
              accessibilityLiveRegion="polite">
              {error}
            </AppText>
            <Button label="Comenzar" variant="hero" onPress={submit} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { ...StyleSheet.absoluteFill, zIndex: 20 },
  flex: { flex: 1 },
  center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18, paddingVertical: 24 },
  box: { width: '100%', maxWidth: 400, borderWidth: 1.5, borderRadius: 24, paddingHorizontal: 22, paddingVertical: 28 },
  intro: { marginTop: 6, marginBottom: 18 },
  label: { marginBottom: 8, marginTop: 4 },
  inputRow: { flexDirection: 'row' },
  hint: { marginTop: 6, marginBottom: 16 },
  error: { marginTop: 10, minHeight: 20 },
});
