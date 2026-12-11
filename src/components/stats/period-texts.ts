import type { PeriodMode } from '@/types';

const TEXTS: Record<PeriodMode, { now: string; past: string; compare: string; empty: string }> = {
  w: { now: 'Esta semana', past: 'Esa semana', compare: 'vs semana anterior', empty: 'Sin registros esta semana.' },
  m: { now: 'Este mes', past: 'Ese mes', compare: 'vs mes anterior', empty: 'Sin registros este mes.' },
  y: { now: 'Este año', past: 'Ese año', compare: 'vs año anterior', empty: 'Sin registros este año.' },
};

export function periodTexts(mode: PeriodMode, isCurrent: boolean) {
  const t = TEXTS[mode];
  return { period: isCurrent ? t.now : t.past, compare: t.compare, empty: t.empty };
}
