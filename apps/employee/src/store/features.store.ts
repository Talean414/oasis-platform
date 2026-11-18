import { MMKV } from 'react-native-mmkv';
import { create } from 'zustand';
import { api } from '../services/api';

// Last known flags are cached so they still apply offline. Unknown or
// not-yet-loaded flags read as OFF (fail closed).
const storage = new MMKV({ id: 'oasis-features' });
const CACHE_KEY = 'flags';

function readCache(): Record<string, boolean> {
  try {
    return JSON.parse(storage.getString(CACHE_KEY) ?? '{}');
  } catch {
    return {};
  }
}

interface FeaturesState {
  flags: Record<string, boolean>;
  refresh: () => Promise<void>;
  isOn: (key: string) => boolean;
}

export const useFeaturesStore = create<FeaturesState>((set, get) => ({
  flags: readCache(),

  refresh: async () => {
    try {
      const { data } = await api.get<{ flags: Record<string, boolean> }>('/features');
      const flags = data.flags ?? {};
      storage.set(CACHE_KEY, JSON.stringify(flags));
      set({ flags });
    } catch {
      // Offline or server error: keep the cached flags.
    }
  },

  isOn: (key) => get().flags[key] === true,
}));
