import { MMKV } from 'react-native-mmkv';
import { create } from 'zustand';
import { AccentTheme, FontScale, GridDensity } from '../theme';

const storage = new MMKV({ id: 'oasis-settings' });

interface SettingsState {
  accentTheme: AccentTheme;
  fontScale: FontScale;
  gridDensity: GridDensity;
  setAccentTheme: (theme: AccentTheme) => void;
  setFontScale: (scale: FontScale) => void;
  setGridDensity: (density: GridDensity) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  accentTheme: (storage.getString('accentTheme') as AccentTheme) ?? 'indigo',
  fontScale: (storage.getString('fontScale') as FontScale) ?? 'medium',
  gridDensity: (storage.getString('gridDensity') as GridDensity) ?? 'comfortable',

  setAccentTheme: (theme) => {
    storage.set('accentTheme', theme);
    set({ accentTheme: theme });
  },
  setFontScale: (scale) => {
    storage.set('fontScale', scale);
    set({ fontScale: scale });
  },
  setGridDensity: (density) => {
    storage.set('gridDensity', density);
    set({ gridDensity: density });
  },
}));
