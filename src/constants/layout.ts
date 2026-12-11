export const Layout = {
  maxContentWidth: 520,
  screenPadding: 16,
  radius: {
    sm: 10,
    md: 12,
    lg: 14,
    card: 22,
    sheet: 24,
    pill: 999,
  },
} as const;

export const STORAGE_KEY = 'seguimiento-diario-v1';

/** Duración del splash animado, en ms. */
export const SPLASH = {
  total: 2700,
  growUp: 1800,
  fadeOut: 500,
} as const;
