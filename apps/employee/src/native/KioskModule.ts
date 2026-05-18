import { NativeModules } from 'react-native';

const { KioskModule } = NativeModules;

export default {
  lock: () => KioskModule?.lock(),
  unlock: () => KioskModule?.unlock(),
  isLocked: (): Promise<boolean> => KioskModule?.isLocked() ?? Promise.resolve(false),
};
