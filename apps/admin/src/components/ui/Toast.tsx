'use client';

import { useEffect } from 'react';
import { useToastStore } from '../../store/toast.store';
import styles from './Toast.module.css';

export function ToastHost() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div className={styles.host}>
      {toasts.map((t) => (
        <ToastRow key={t.id} id={t.id} message={t.message} tone={t.tone} durationMs={t.durationMs} onDismiss={dismiss} />
      ))}
    </div>
  );
}

function ToastRow({
  id,
  message,
  tone,
  durationMs,
  onDismiss,
}: {
  id: number;
  message: string;
  tone: string;
  durationMs: number;
  onDismiss: (id: number) => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(id), durationMs);
    return () => clearTimeout(timer);
  }, [id, durationMs, onDismiss]);

  return (
    <div className={`${styles.toast} ${styles[tone] ?? ''}`} onClick={() => onDismiss(id)}>
      {message}
    </div>
  );
}
