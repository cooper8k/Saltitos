export type DayPhase = 'morning' | 'sunset' | 'night';

/** Hora de inicio (inclusive) de cada momento del día. */
export const PHASE_START = { morning: 6, sunset: 13, night: 20 } as const;

/** 6:00–12:59 mañana · 13:00–19:59 atardecer · 20:00–5:59 noche. */
export function getDayPhase(date: Date): DayPhase {
  const h = date.getHours();
  if (h >= PHASE_START.morning && h < PHASE_START.sunset) return 'morning';
  if (h >= PHASE_START.sunset && h < PHASE_START.night) return 'sunset';
  return 'night';
}
