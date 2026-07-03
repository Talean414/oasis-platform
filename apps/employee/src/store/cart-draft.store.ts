import { MMKV } from 'react-native-mmkv';
import { create } from 'zustand';
import { CartItem, Mode } from '../types/order';

const storage = new MMKV({ id: 'oasis-cart-draft' });

function readCart(): CartItem[] {
  try {
    const raw = storage.getString('cart');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

interface CartDraftState {
  cart: CartItem[];
  mode: Mode;
  notes: string;
  // Mirrors useState's setter shape (value or updater) so existing
  // `setCart((prev) => ...)` call sites in CalculatorScreen carry over as-is.
  setCart: (next: CartItem[] | ((prev: CartItem[]) => CartItem[])) => void;
  setMode: (mode: Mode) => void;
  setNotes: (notes: string) => void;
  clearDraft: () => void;
}

export const useCartDraftStore = create<CartDraftState>((set, get) => ({
  cart: readCart(),
  mode: (storage.getString('mode') as Mode) ?? 'WHOLESALE',
  notes: storage.getString('notes') ?? '',

  setCart: (next) => {
    const resolved = typeof next === 'function' ? next(get().cart) : next;
    storage.set('cart', JSON.stringify(resolved));
    set({ cart: resolved });
  },
  setMode: (mode) => {
    storage.set('mode', mode);
    set({ mode });
  },
  setNotes: (notes) => {
    storage.set('notes', notes);
    set({ notes });
  },
  clearDraft: () => {
    storage.set('cart', JSON.stringify([]));
    storage.set('notes', '');
    set({ cart: [], notes: '' });
  },
}));

// Read once at boot (before any component subscribes) so callers can show a
// "restored an in-progress order" toast without racing the store's own init.
export function getInitialDraftItemCount(): number {
  return readCart().length;
}
