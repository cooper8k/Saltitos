import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { StartupGate } from '@/components/onboarding/startup-gate';
import { FONT_ASSETS } from '@/constants/fonts';
import { AppDataProvider, useAppData } from '@/context/app-data';
import { AppThemeProvider, useAppTheme } from '@/context/app-theme';
import { SheetsProvider } from '@/context/sheets';
import { ToastProvider } from '@/context/toast';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(FONT_ASSETS);

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <AppDataProvider>
          <AppThemeProvider>
            <ReadyGate fontsReady={fontsLoaded || !!fontError}>
              <ToastProvider>
                <SheetsProvider>
                  <AppShell />
                </SheetsProvider>
              </ToastProvider>
            </ReadyGate>
          </AppThemeProvider>
        </AppDataProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

/** No muestra la app hasta tener fuentes y datos; entonces oculta el splash nativo. */
function ReadyGate({ fontsReady, children }: { fontsReady: boolean; children: ReactNode }) {
  const { ready } = useAppData();
  const isReady = fontsReady && ready;

  useEffect(() => {
    if (isReady) SplashScreen.hideAsync();
  }, [isReady]);

  return isReady ? children : null;
}

function AppShell() {
  const { colors, isDark } = useAppTheme();
  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
      <StartupGate />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
