import { useEffect, useState } from 'react';

import { SPLASH } from '@/constants/layout';
import { useAppData } from '@/context/app-data';

import { SplashOverlay } from './splash-overlay';
import { WelcomeOverlay } from './welcome-overlay';

/** Muestra el splash animado y, si falta el nombre o el animalito, la bienvenida. */
export function StartupGate() {
  const { state } = useAppData();
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSplashDone(true), SPLASH.total);
    return () => clearTimeout(t);
  }, []);

  if (!splashDone) return <SplashOverlay />;
  if (!state.name || !state.avatar) return <WelcomeOverlay />;
  return null;
}
