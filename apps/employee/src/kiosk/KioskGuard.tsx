import React, {
  useEffect,
} from 'react';

import {
  BackHandler,
} from 'react-native';

import KioskModule from '../native/KioskModule';

import { useSocket } from '../hooks/useSocket';

import { useAuthStore } from '../store/auth.store';

export const KioskGuard = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const {
    kioskMode,
  } = useAuthStore();

  const {
    reportExitAttempt,
  } = useSocket();

  // ─────────────────────────────────────────────
  // NATIVE KIOSK LOCKDOWN
  // ─────────────────────────────────────────────

  useEffect(() => {
    if (
      kioskMode === 'KIOSK'
    ) {
      console.log(
        '🔒 Entering kiosk lockdown',
      );

      KioskModule.lock();
    } else {
      console.log(
        '🔓 Exiting kiosk lockdown',
      );

      KioskModule.unlock();
    }
  }, [kioskMode]);

  // ─────────────────────────────────────────────
  // BLOCK HARDWARE BACK BUTTON
  // ─────────────────────────────────────────────

  useEffect(() => {
    if (
      kioskMode !== 'KIOSK'
    ) {
      return;
    }

    const sub =
      BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          console.log(
            '🚨 Back button blocked in kiosk mode',
          );

          reportExitAttempt();

          return true;
        },
      );

    return () => {
      sub.remove();
    };
  }, [
    kioskMode,
    reportExitAttempt,
  ]);

  return <>{children}</>;
};
