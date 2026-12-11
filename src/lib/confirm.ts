import { Alert, Platform } from 'react-native';

type ConfirmOptions = {
  title: string;
  message: string;
  confirmText: string;
  /** Botón rojo (acciones que no se pueden deshacer). */
  destructive?: boolean;
  onConfirm: () => void;
};

/** Pide confirmación con un diálogo del sistema (en la web, `window.confirm`). */
export function confirmAction({ title, message, confirmText, destructive, onConfirm }: ConfirmOptions) {
  // Alert con botones no funciona en la web.
  if (Platform.OS === 'web') {
    if (globalThis.confirm?.(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmText, style: destructive ? 'destructive' : 'default', onPress: onConfirm },
  ]);
}
