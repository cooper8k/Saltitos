import { daysBetween, parseKey } from './date';

const LOCALE = 'es-CL';

export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Número con máximo un decimal, o "—" si no hay valor. */
export const formatNumber = (n: number | null | undefined) =>
  n == null ? '—' : n.toLocaleString(LOCALE, { maximumFractionDigits: 1 });

/** "+1,2" / "-0,5" / "—" */
export const formatDiff = (n: number | null) => (n == null ? '—' : `${n >= 0 ? '+' : ''}${formatNumber(n)}`);

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const pluralDays = (n: number) => plural(n, 'día', 'días');

const stripDot = (s: string) => s.replace('.', '');

/** "lunes, 3 de marzo" */
export const formatLongDate = (key: string) =>
  parseKey(key).toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' });

/** "3 mar" */
export const formatShortDate = (key: string) =>
  stripDot(parseKey(key).toLocaleDateString(LOCALE, { day: 'numeric', month: 'short' }));

/** "3 de marzo" */
export const formatDayMonth = (d: Date) => d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long' });

/** "Marzo de 2026" */
export const formatMonthYear = (d: Date) =>
  capitalize(d.toLocaleDateString(LOCALE, { month: 'long', year: 'numeric' }));

/** "mar" */
export const formatShortMonth = (d: Date) => stripDot(d.toLocaleDateString(LOCALE, { month: 'short' }));

/** "Te uniste el 3 de marzo de 2026 · hace 5 días" */
export function formatJoined(joinedKey: string, today: Date) {
  const d = parseKey(joinedKey);
  const n = daysBetween(d, today);
  const date = d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' });
  const ago = n <= 0 ? 'hoy' : n === 1 ? 'hace 1 día' : `hace ${n} días`;
  return `Te uniste el ${date} · ${ago}`;
}
