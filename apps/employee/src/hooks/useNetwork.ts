import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

export interface NetworkStatus {
  isOnline: boolean;
  isChecking: boolean;
}

export function useNetwork(): NetworkStatus {
  const [isOnline, setIsOnline] = useState(true);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Fetch once immediately
    NetInfo.fetch().then((state: NetInfoState) => {
      setIsOnline(
        !!(state.isConnected && state.isInternetReachable),
      );
      setIsChecking(false);
    });

    // Then subscribe to changes
    const unsub = NetInfo.addEventListener((state: NetInfoState) => {
      setIsOnline(
        !!(state.isConnected && state.isInternetReachable),
      );
    });

    return unsub;
  }, []);

  return { isOnline, isChecking };
}
