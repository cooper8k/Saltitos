import { parseKey } from './date';

/** Cuántas veces se puede cambiar el nombre por año calendario. */
export const MAX_NAME_CHANGES_PER_YEAR = 3;

/** Cambios de nombre hechos este año, cuántos quedan y cuándo se renuevan. */
export function nameChangeStatus(changes: string[] | undefined, today: Date) {
  const year = today.getFullYear();
  const used = (changes ?? []).filter((k) => parseKey(k).getFullYear() === year).length;
  return {
    used,
    remaining: Math.max(0, MAX_NAME_CHANGES_PER_YEAR - used),
    /** 1 de enero del próximo año. */
    resetsOn: new Date(year + 1, 0, 1),
  };
}
