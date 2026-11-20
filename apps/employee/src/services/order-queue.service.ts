import { AxiosError } from 'axios';
import NetInfo from '@react-native-community/netinfo';
import { MMKV } from 'react-native-mmkv';
import { api } from './api';

const storage = new MMKV({ id: 'oasis-order-queue' });
const QUEUE_KEY = 'pending_orders';

export interface QueuedOrder {
  id: string;           // local uid
  payload: any;         // exact POST /orders body
  queuedAt: string;
  attempts: number;
}

// ── Read / write queue from MMKV ─────────────────────────────────────────────

function readQueue(): QueuedOrder[] {
  try {
    const raw = storage.getString(QUEUE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeQueue(queue: QueuedOrder[]) {
  storage.set(QUEUE_KEY, JSON.stringify(queue));
}

// ── Public API ────────────────────────────────────────────────────────────────

export function enqueueOrder(payload: any): string {
  const id = Math.random().toString(36).slice(2, 9);
  const queue = readQueue();
  queue.push({ id, payload, queuedAt: new Date().toISOString(), attempts: 0 });
  writeQueue(queue);
  return id;
}

export function getPendingCount(): number {
  return readQueue().length;
}

export function clearQueue() {
  storage.delete(QUEUE_KEY);
}

// ── Queue management (view/edit/resend/cancel individual orders) ──────────────

export function getQueue(): QueuedOrder[] {
  return readQueue();
}

// A queued payload is a flat snapshot (ids/names/prices as sent to the
// server), not a reconstructible cart — this only patches that snapshot
// in place (qty/price/item removal), it never re-runs pairing validation.
export function updateQueuedOrder(id: string, payload: any): void {
  const queue = readQueue();
  const idx = queue.findIndex((q) => q.id === id);
  if (idx === -1) return;
  queue[idx] = { ...queue[idx], payload };
  writeQueue(queue);
}

export function removeQueuedOrder(id: string): void {
  writeQueue(readQueue().filter((q) => q.id !== id));
}

// Resend a single queued order on demand (as opposed to flushOrderQueue's
// bulk retry-on-reconnect). Same success/reject rules as flushOrderQueue.
export async function resendOne(id: string): Promise<{ success: boolean; message?: string }> {
  const queue = readQueue();
  const item = queue.find((q) => q.id === id);
  if (!item) return { success: false, message: 'Order not found in queue.' };

  try {
    await api.post('/orders', item.payload);
    writeQueue(queue.filter((q) => q.id !== id));
    return { success: true };
  } catch (err) {
    const axiosErr = err as AxiosError<{ message?: string | string[] }>;
    if (!axiosErr.response) {
      return { success: false, message: 'Still no connection — try again shortly.' };
    }
    // A real rejection — drop it, same as flushOrderQueue, since retrying
    // the identical payload will just fail the same way again.
    const serverMessage = axiosErr.response.data?.message;
    writeQueue(queue.filter((q) => q.id !== id));
    return {
      success: false,
      message: Array.isArray(serverMessage) ? serverMessage.join('\n') : serverMessage ?? 'Order rejected by server.',
    };
  }
}

// ── Flush — called when network comes back online ─────────────────────────────
// Returns { succeeded, failed } counts.

export async function flushOrderQueue(): Promise<{
  succeeded: number;
  failed: number;
  rejected: { id: string; message: string }[];
}> {
  const queue = readQueue();
  if (queue.length === 0) return { succeeded: 0, failed: 0, rejected: [] };

  let succeeded = 0;
  let failed = 0;
  const rejected: { id: string; message: string }[] = [];
  const remaining: QueuedOrder[] = [];

  for (const item of queue) {
    try {
      await api.post('/orders', item.payload);
      succeeded++;
      // Discard on success — do not keep in queue
    } catch (err) {
      // Only a true connectivity failure (no response) belongs back in the
      // queue for a later retry. A response means the server actually
      // looked at the order and rejected it — retrying the same payload
      // will just fail the same way, so drop it and tell the employee why
      // instead of silently discarding it after N attempts.
      const axiosErr = err as AxiosError<{ message?: string | string[] }>;
      if (!axiosErr.response) {
        failed++;
        if (item.attempts < 4) {
          remaining.push({ ...item, attempts: item.attempts + 1 });
        } else {
          rejected.push({ id: item.id, message: 'Gave up after 5 attempts — could not reach the server.' });
        }
      } else {
        const serverMessage = axiosErr.response.data?.message;
        rejected.push({
          id: item.id,
          message: Array.isArray(serverMessage) ? serverMessage.join('\n') : serverMessage ?? 'Order rejected by server.',
        });
      }
    }
  }

  writeQueue(remaining);
  return { succeeded, failed, rejected };
}

// ── Network listener — auto-flush when online ─────────────────────────────────
// Call startQueueListener() once at app boot (in root navigator).

let listenerActive = false;

export function startQueueListener(
  onFlush?: (result: { succeeded: number; failed: number; rejected: { id: string; message: string }[] }) => void,
) {
  if (listenerActive) return;
  listenerActive = true;

  NetInfo.addEventListener((state) => {
    if (state.isConnected && state.isInternetReachable) {
      flushOrderQueue().then((result) => {
        if (result.succeeded > 0 || result.failed > 0 || result.rejected.length > 0) {
          onFlush?.(result);
        }
      });
    }
  });
}
