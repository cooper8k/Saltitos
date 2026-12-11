import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { defaultParamName, MAX_PARAMS, MIN_PARAMS, newParamId } from '@/constants/params';
import { startOfToday, toKey } from '@/lib/date';
import { nameChangeStatus } from '@/lib/name-changes';
import { computeStreak, stageForStreak } from '@/lib/stats';
import { createInitialState, loadState, saveState } from '@/lib/storage';
import type { AppState, AvatarId, Entry, PaletteName, ThemeMode } from '@/types';

type AppDataContextValue = {
  state: AppState;
  /** true cuando ya se leyó el estado guardado. */
  ready: boolean;
  today: Date;
  todayKey: string;
  /** Pone el nombre por primera vez (no cuenta como cambio). */
  setName: (name: string) => void;
  /** Cambia el nombre si quedan cambios este año. Devuelve si se pudo. */
  changeName: (name: string) => boolean;
  setAvatar: (avatar: AvatarId) => void;
  setParamName: (index: number, name: string) => void;
  /** Agrega un parámetro al final (hasta `MAX_PARAMS`). */
  addParam: (name: string) => void;
  /** Quita un parámetro (siempre queda al menos `MIN_PARAMS`). */
  removeParam: (index: number) => void;
  /** Guarda un día y devuelve la etapa nueva de la mascota si subió, o `null`. */
  saveEntry: (key: string, entry: Entry) => number | null;
  deleteEntry: (key: string) => void;
  setTheme: (mode: ThemeMode) => void;
  setPalette: (palette: PaletteName) => void;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [today] = useState(startOfToday);
  const todayKey = toKey(today);
  const [state, setState] = useState<AppState>(() => createInitialState(today));
  const [ready, setReady] = useState(false);
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    loadState(today).then((loaded) => {
      // Quien ya tenía nombre pero no fecha de ingreso, se "une" hoy.
      setState(loaded.name && !loaded.joined ? { ...loaded, joined: todayKey } : loaded);
      setReady(true);
    });
  }, [today, todayKey]);

  useEffect(() => {
    if (ready) saveState(state);
  }, [state, ready]);

  const update = useCallback((fn: (s: AppState) => AppState) => setState(fn), []);

  /** Primer nombre (bienvenida): no cuenta como cambio. */
  const setName = useCallback(
    (name: string) => update((s) => ({ ...s, name: name.trim(), joined: s.joined ?? todayKey })),
    [update, todayKey],
  );

  const changeName = useCallback(
    (name: string) => {
      const current = stateRef.current;
      const clean = name.trim();
      if (!clean || clean === current.name) return false;
      if (nameChangeStatus(current.nameChanges, today).remaining <= 0) return false;
      update((s) => ({ ...s, name: clean, nameChanges: [...(s.nameChanges ?? []), todayKey] }));
      return true;
    },
    [update, today, todayKey],
  );

  const setAvatar = useCallback((avatar: AvatarId) => update((s) => ({ ...s, avatar })), [update]);

  const setParamName = useCallback(
    (index: number, name: string) =>
      update((s) => ({
        ...s,
        params: s.params.map((p, i) => (i === index ? { ...p, name: name.trim() || defaultParamName(i) } : p)),
      })),
    [update],
  );

  const addParam = useCallback(
    (name: string) =>
      update((s) =>
        s.params.length >= MAX_PARAMS
          ? s
          : { ...s, params: [...s.params, { id: newParamId(), name: name.trim() || defaultParamName(s.params.length) }] },
      ),
    [update],
  );

  // Los registros antiguos de ese parámetro quedan guardados, pero ya no se muestran.
  const removeParam = useCallback(
    (index: number) =>
      update((s) => (s.params.length <= MIN_PARAMS ? s : { ...s, params: s.params.filter((_, i) => i !== index) })),
    [update],
  );

  const saveEntry = useCallback(
    (key: string, entry: Entry) => {
      const current = stateRef.current;
      // El primer registro real borra los datos de ejemplo.
      const base = current.sample ? {} : current.entries;
      const entries = { ...base, [key]: entry };
      const before = stageForStreak(computeStreak(current.entries, today).count);
      const after = stageForStreak(computeStreak(entries, today).count);
      update((s) => ({ ...s, sample: false, entries: { ...(s.sample ? {} : s.entries), [key]: entry } }));
      return after > before ? after : null;
    },
    [update, today],
  );

  const deleteEntry = useCallback(
    (key: string) =>
      update((s) => {
        const { [key]: _removed, ...entries } = s.entries;
        return { ...s, entries };
      }),
    [update],
  );

  const setTheme = useCallback((theme: ThemeMode) => update((s) => ({ ...s, theme })), [update]);
  const setPalette = useCallback((cal: PaletteName) => update((s) => ({ ...s, cal })), [update]);

  const value = useMemo(
    () => ({
      state,
      ready,
      today,
      todayKey,
      setName,
      changeName,
      setAvatar,
      setParamName,
      addParam,
      removeParam,
      saveEntry,
      deleteEntry,
      setTheme,
      setPalette,
    }),
    [
      state,
      ready,
      today,
      todayKey,
      setName,
      changeName,
      setAvatar,
      setParamName,
      addParam,
      removeParam,
      saveEntry,
      deleteEntry,
      setTheme,
      setPalette,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData debe usarse dentro de <AppDataProvider>');
  return ctx;
}
