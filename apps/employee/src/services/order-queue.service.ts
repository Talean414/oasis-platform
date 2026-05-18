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

// ── Flush — called when network comes back online ─────────────────────────────
// Returns { succeeded, failed } counts.

export async function flushOrderQueue(): Promise<{
  succeeded: number;
  failed: number;
}> {
  const queue = readQueue();
  if (queue.length === 0) return { succeeded: 0, failed: 0 };

  let succeeded = 0;
  let failed = 0;
  const remaining: QueuedOrder[] = [];

  for (const item of queue) {
    try {
      await api.post('/orders', item.payload);
      succeeded++;
      // Discard on success — do not keep in queue
    } catch {
      failed++;
      // Keep in queue with incremented attempt count
      // Drop after 5 attempts to avoid infinite loops
      if (item.attempts < 4) {
        remaining.push({ ...item, attempts: item.attempts + 1 });
      }
    }
  }

  writeQueue(remaining);
  return { succeeded, failed };
}

// ── Network listener — auto-flush when online ─────────────────────────────────
// Call startQueueListener() once at app boot (in root navigator).

let listenerActive = false;

export function startQueueListener(
  onFlush?: (result: { succeeded: number; failed: number }) => void,
) {
  if (listenerActive) return;
  listenerActive = true;

  NetInfo.addEventListener((state) => {
    if (state.isConnected && state.isInternetReachable) {
      flushOrderQueue().then((result) => {
        if (result.succeeded > 0 || result.failed > 0) {
          onFlush?.(result);
        }
      });
    }
  });
}
