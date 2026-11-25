import { create } from 'zustand';
import { api } from '../services/api';

/**
 * Feature flags resolved by the gateway for the logged-in user's branch.
 * Unknown or not-yet-loaded flags read as OFF (fail closed).
 */
interface FeaturesState {
  flags: Record<string, boolean>;
  loaded: boolean;
  load: () => Promise<void>;
  isOn: (key: string) => boolean;
}

export const useFeaturesStore = create<FeaturesState>((set, get) => ({
  flags: {},
  loaded: false,

  load: async () => {
    try {
      const { data } = await api.get<{ flags: Record<string, boolean> }>('/features');
      set({ flags: data.flags ?? {}, loaded: true });
    } catch {
      // Keep whatever we had. Unknown flags stay OFF.
      set({ loaded: true });
    }
  },

  isOn: (key) => get().flags[key] === true,
}));
