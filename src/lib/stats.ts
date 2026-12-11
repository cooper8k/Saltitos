import { PET_STAGES } from '@/constants/pet';
import type { Entries, Entry, Param, PeriodMode } from '@/types';

import { addDays, daysInMonth, MONTH_INITIALS, toKey, WEEKDAY_INITIALS, weekdayMondayFirst } from './date';
import { formatMonthYear, formatShortMonth } from './format';

export const mean = (values: number[]) =>
  values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;

const isNumber = (v: number | null | undefined): v is number => v != null;

/** Promedio de todos los parámetros de un día. */
export const dayAverage = (entry: Entry | undefined, params: Param[]) =>
  entry ? mean(params.map((p) => entry[p.id]).filter(isNumber)) : null;

/** Valores registrados de un parámetro en una lista de días. */
export const paramValues = (days: Date[], entries: Entries, paramId: string) =>
  days
    .map((d) => ({ key: toKey(d), value: entries[toKey(d)]?.[paramId] }))
    .filter((x): x is { key: string; value: number } => x.value != null);

// ─── Períodos ────────────────────────────────────────────────────────────────

/** Días que componen la semana (lun–dom), el mes o el año de `ref`. */
export function getPeriodDays(mode: PeriodMode, ref: Date): Date[] {
  const y = ref.getFullYear();
  if (mode === 'y') {
    const days: Date[] = [];
    for (let d = new Date(y, 0, 1); d.getFullYear() === y; d = addDays(d, 1)) days.push(d);
    return days;
  }
  if (mode === 'w') {
    const start = addDays(ref, -weekdayMondayFirst(ref));
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }
  const m = ref.getMonth();
  return Array.from({ length: daysInMonth(y, m) }, (_, i) => new Date(y, m, i + 1));
}

/** Fecha de referencia del período anterior (`dir = -1`) o siguiente (`dir = 1`). */
export function shiftPeriod(mode: PeriodMode, days: Date[], dir: 1 | -1) {
  const a = days[0];
  if (mode === 'w') return addDays(a, 7 * dir);
  if (mode === 'y') return new Date(a.getFullYear() + dir, 0, 1);
  return new Date(a.getFullYear(), a.getMonth() + dir, 1);
}

/** "3 mar – 9 mar", "Marzo de 2026" o "2026". */
export function periodLabel(mode: PeriodMode, days: Date[]) {
  const a = days[0];
  const b = days[days.length - 1];
  if (mode === 'y') return String(a.getFullYear());
  if (mode === 'w') return `${a.getDate()} ${formatShortMonth(a)} – ${b.getDate()} ${formatShortMonth(b)}`;
  return formatMonthYear(a);
}

// ─── Racha y mascota ─────────────────────────────────────────────────────────

/** Días seguidos con registro. Si hoy no hay registro, cuenta desde ayer. */
export function computeStreak(entries: Entries, today: Date) {
  const registeredToday = !!entries[toKey(today)];
  let count = 0;
  let d = registeredToday ? today : addDays(today, -1);
  while (entries[toKey(d)]) {
    count++;
    d = addDays(d, -1);
  }
  return { count, registeredToday };
}

/** Etapa de la mascota según los días de racha. */
export function stageForStreak(days: number) {
  let stage = 0;
  PET_STAGES.forEach((s, i) => {
    if (days >= s.minDays) stage = i;
  });
  return stage;
}

/** Progreso (0–100) y días que faltan hasta la siguiente etapa. */
export function stageProgress(days: number) {
  const stage = stageForStreak(days);
  const next = PET_STAGES[stage + 1];
  if (!next) return { stage, next: undefined, progress: 100, daysLeft: 0 };
  const lo = PET_STAGES[stage].minDays;
  return {
    stage,
    next,
    progress: Math.round(((days - lo) / (next.minDays - lo)) * 100),
    daysLeft: next.minDays - days,
  };
}

// ─── Estadísticas por período ────────────────────────────────────────────────

export function bestDay(keys: string[], entries: Entries, params: Param[]) {
  let best: { key: string; avg: number } | null = null;
  for (const key of keys) {
    const avg = dayAverage(entries[key], params);
    if (avg != null && (!best || avg > best.avg)) best = { key, avg };
  }
  return best;
}

export function paramPeriodStats(days: Date[], prevDays: Date[], entries: Entries, paramId: string) {
  const values = paramValues(days, entries, paramId);
  if (!values.length) return null;
  const avg = mean(values.map((x) => x.value))!;
  const prevAvg = mean(paramValues(prevDays, entries, paramId).map((x) => x.value));
  const max = values.reduce((a, b) => (b.value > a.value ? b : a));
  const min = values.reduce((a, b) => (b.value < a.value ? b : a));
  return { avg, max, min, count: values.length, diff: prevAvg == null ? null : avg - prevAvg };
}

// ─── Series de gráficos ──────────────────────────────────────────────────────

export type ChartSeries = { labels: string[]; values: (number | null)[] };

/** Serie de un parámetro: por día (semana/mes) o promedio por mes (año). */
export function buildSeries(mode: PeriodMode, days: Date[], entries: Entries, paramId: string): ChartSeries {
  const valueOf = (d: Date) => entries[toKey(d)]?.[paramId] ?? null;

  if (mode === 'y') {
    const values = Array.from({ length: 12 }, (_, m) =>
      mean(days.filter((d) => d.getMonth() === m).map(valueOf).filter(isNumber)),
    );
    return { labels: MONTH_INITIALS, values };
  }
  return {
    labels: days.map((d, i) => (mode === 'w' ? WEEKDAY_INITIALS[i] : String(d.getDate()))),
    values: days.map(valueOf),
  };
}
