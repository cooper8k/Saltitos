import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { resolvePalette } from '@/constants/palettes';
import type { ThemeColors } from '@/types';

import { useAppData } from './app-data';

type AppTheme = { colors: ThemeColors; isDark: boolean };

const AppThemeContext = createContext<AppTheme | null>(null);

/** Combina el modo (claro/oscuro/automático) y la paleta elegidos en Ajustes. */
export function AppThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const { state } = useAppData();
  const mode = state.theme ?? 'auto';
  const isDark = mode === 'auto' ? system === 'dark' : mode === 'dark';

  const value = useMemo(() => ({ colors: resolvePalette(state.cal, isDark), isDark }), [state.cal, isDark]);

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme() {
  const ctx = useContext(AppThemeContext);
  if (!ctx) throw new Error('useAppTheme debe usarse dentro de <AppThemeProvider>');
  return ctx;
}
