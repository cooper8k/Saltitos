import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { BottomSheet } from '@/components/ui/bottom-sheet';
import { AvatarSheet } from '@/components/sheets/avatar-sheet';
import { ChangeNameSheet } from '@/components/sheets/change-name-sheet';
import { ParamPickerSheet } from '@/components/sheets/param-picker-sheet';
import { RegisterSheet } from '@/components/sheets/register-sheet';
import { SettingsSheet } from '@/components/sheets/settings-sheet';
import { SummarySheet } from '@/components/sheets/summary-sheet';

type SheetState =
  | { type: 'register'; dateKey: string }
  | { type: 'summary'; dateKey: string }
  | { type: 'settings' }
  | { type: 'avatar' }
  | { type: 'changeName'; openedAt: number }
  /** `index` indefinido = agregar un parámetro nuevo. `openedAt` reinicia la hoja en cada apertura. */
  | { type: 'paramPicker'; index?: number; openedAt: number }
  | null;

type SheetsContextValue = {
  openRegister: (dateKey: string) => void;
  openSummary: (dateKey: string) => void;
  openSettings: () => void;
  openAvatar: () => void;
  openChangeName: () => void;
  /** Elegir el nombre de un parámetro; sin índice, agrega uno nuevo. */
  openParamPicker: (index?: number) => void;
  close: () => void;
};

const SheetsContext = createContext<SheetsContextValue | null>(null);

/** Hojas que suben desde abajo: registro diario, resumen de un día, ajustes y elegir parámetro. */
export function SheetsProvider({ children }: { children: ReactNode }) {
  const [sheet, setSheet] = useState<SheetState>(null);
  // El contenido se mantiene mientras la hoja se desvanece al cerrarse.
  const [open, setOpen] = useState(false);

  const show = useCallback((s: SheetState) => {
    setSheet(s);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo<SheetsContextValue>(
    () => ({
      openRegister: (dateKey) => show({ type: 'register', dateKey }),
      openSummary: (dateKey) => show({ type: 'summary', dateKey }),
      openSettings: () => show({ type: 'settings' }),
      openAvatar: () => show({ type: 'avatar' }),
      openChangeName: () => show({ type: 'changeName', openedAt: Date.now() }),
      openParamPicker: (index) => show({ type: 'paramPicker', index, openedAt: Date.now() }),
      close,
    }),
    [show, close],
  );

  return (
    <SheetsContext.Provider value={value}>
      {children}
      <BottomSheet visible={open} onClose={close}>
        {sheet?.type === 'register' && <RegisterSheet key={sheet.dateKey} dateKey={sheet.dateKey} />}
        {sheet?.type === 'summary' && <SummarySheet dateKey={sheet.dateKey} />}
        {sheet?.type === 'settings' && <SettingsSheet />}
        {sheet?.type === 'avatar' && <AvatarSheet />}
        {sheet?.type === 'changeName' && <ChangeNameSheet key={sheet.openedAt} />}
        {sheet?.type === 'paramPicker' && <ParamPickerSheet key={sheet.openedAt} index={sheet.index} />}
      </BottomSheet>
    </SheetsContext.Provider>
  );
}

export function useSheets() {
  const ctx = useContext(SheetsContext);
  if (!ctx) throw new Error('useSheets debe usarse dentro de <SheetsProvider>');
  return ctx;
}
