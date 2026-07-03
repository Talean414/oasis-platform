import { create } from 'zustand';

export interface AlertButton {
  text: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
}

export interface AlertRequest {
  title: string;
  message?: string;
  buttons: AlertButton[];
}

export type ToastTone = 'success' | 'error' | 'info' | 'warning';

export interface ToastRequest {
  id: number;
  message: string;
  tone: ToastTone;
  durationMs: number;
}

interface AlertHostState {
  current: AlertRequest | null;
  toast: ToastRequest | null;
}

let toastCounter = 0;

export const useAlertHostStore = create<AlertHostState>(() => ({
  current: null,
  toast: null,
}));

// Imperative API mirroring React Native's Alert.alert(title, message, buttons)
// so existing call sites migrate near-verbatim.
export function showAlert(
  title: string,
  message?: string,
  buttons?: AlertButton[],
): void {
  useAlertHostStore.setState({
    current: {
      title,
      message,
      buttons: buttons && buttons.length > 0 ? buttons : [{ text: 'OK' }],
    },
  });
}

export function dismissAlert(): void {
  useAlertHostStore.setState({ current: null });
}

export function showToast(
  message: string,
  tone: ToastTone = 'info',
  durationMs = 3000,
): void {
  toastCounter += 1;
  useAlertHostStore.setState({
    toast: { id: toastCounter, message, tone, durationMs },
  });
}

export function dismissToast(): void {
  useAlertHostStore.setState({ toast: null });
}
