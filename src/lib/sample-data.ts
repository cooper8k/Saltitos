import type { Entries, Entry } from '@/types';

import { addDays, toKey } from './date';

/** Genera ~55 días de datos de ejemplo (deterministas) para probar los gráficos. */
export function generateSampleEntries(today: Date, paramCount = 5): Entries {
  const entries: Entries = {};
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  for (let i = 1; i <= 55; i++) {
    if (rand() < 0.14) continue;
    const entry: Entry = {};
    for (let j = 0; j < paramCount; j++) {
      const v = 5.6 + 2.3 * Math.sin((i + j * 4) / 4.5) + (rand() - 0.5) * 3.2;
      entry[`p${j + 1}`] = Math.max(1, Math.min(10, Math.round(v)));
    }
    entries[toKey(addDays(today, -i))] = entry;
  }
  return entries;
}
