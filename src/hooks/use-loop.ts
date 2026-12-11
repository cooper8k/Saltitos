import { useEffect } from 'react';
import {
  Easing,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

type Options = {
  /** Ida y vuelta (0 → 1 → 0) en vez de reiniciar en 0. */
  yoyo?: boolean;
  delay?: number;
  linear?: boolean;
};

/** Valor animado de 0 a 1 que se repite para siempre (queda en 0 si el sistema pide menos movimiento). */
export function useLoop(duration: number, { yoyo = true, delay = 0, linear = false }: Options = {}) {
  const reduceMotion = useReducedMotion();
  const t = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) return;
    const easing = linear ? Easing.linear : Easing.inOut(Easing.ease);
    t.value = withDelay(delay, withRepeat(withTiming(1, { duration, easing }), -1, yoyo));
  }, [duration, yoyo, delay, linear, reduceMotion, t]);

  return t;
}
