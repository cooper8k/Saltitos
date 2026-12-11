import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEY } from '@/constants/layout';
import { createDefaultParams } from '@/constants/params';
import type { AppState } from '@/types';

import { generateSampleEntries } from './sample-data';

export const createInitialState = (today: Date): AppState => ({
  params: createDefaultParams(),
  entries: generateSampleEntries(today),
  sample: true,
});

/** Lee el estado guardado; si no hay (o está dañado) devuelve el estado inicial con datos de ejemplo. */
export async function loadState(today: Date): Promise<AppState> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as AppState) : null;
    if (parsed && Array.isArray(parsed.params)) return { ...parsed, entries: parsed.entries ?? {} };
  } catch {
    // Datos ilegibles: se empieza de nuevo.
  }
  return createInitialState(today);
}

export async function saveState(state: AppState) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Si no se puede guardar, la app sigue funcionando en memoria.
  }
}
