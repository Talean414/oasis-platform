import { bootstrapEmployeeProfile } from '@/services/employee.service';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { AppAlert } from '../components/AppAlert';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { KioskGuard } from '../kiosk/KioskGuard';
import { performTokenRefresh } from '../services/api';
import { CalculatorScreen } from '../screens/CalculatorScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { OrderHistoryScreen } from '../screens/OrderHistoryScreen';
import { QueuedOrdersScreen } from '../screens/QueuedOrdersScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { useAuthStore } from '../store/auth.store';
import { colors, fontSize } from '../theme';

// Keep the native splash on screen past JS load — it's only hidden once the
// auth/profile bootstrap below resolves, so there's no flash of a blank or
// spinner-only frame between "native splash" and "app ready".
SplashScreen.preventAutoHideAsync().catch(() => {});

// How long before the access token expires to refresh it proactively, so an
// idle period never has to hit the reactive (401-triggered) refresh path at
// all — that path only fires after a request has already failed.
const PROACTIVE_REFRESH_MARGIN_MS = 60_000;

export type RootStackParamList = {
  Login: undefined;
  Calculator: undefined;
  Settings: undefined;
  QueuedOrders: undefined;
  OrderHistory: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const { accessToken, employeeId, tokenExpiresAt } = useAuthStore();
  const [booting, setBooting] = useState(true);

  // After tokens are available, fetch employeeId + name once
  useEffect(() => {
    if (!accessToken) {
      setBooting(false);
      return;
    }
    if (employeeId) {
      // Already bootstrapped from MMKV on a previous session
      setBooting(false);
      return;
    }
    bootstrapEmployeeProfile()
      .catch(() => {
        // Profile fetch failed — clear session and show login
        useAuthStore.getState().clear();
      })
      .finally(() => setBooting(false));
  }, [accessToken]);

  // Only release the native splash once boot resolves — see
  // preventAutoHideAsync() above for why this stays chained rather than
  // hiding as soon as the JS bundle starts running.
  useEffect(() => {
    if (!booting) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [booting]);

  // Proactive refresh — reschedules itself every time tokenExpiresAt changes
  // (i.e. after every successful refresh), so the session renews silently in
  // the background instead of only reacting to an already-failed request.
  useEffect(() => {
    if (!accessToken || !tokenExpiresAt) return;
    const delay = tokenExpiresAt - Date.now() - PROACTIVE_REFRESH_MARGIN_MS;
    const timer = setTimeout(
      () => {
        performTokenRefresh().catch(() => {
          // A failed proactive refresh is not fatal here — the reactive
          // 401 path in api.ts remains the backstop for the next request.
        });
      },
      Math.max(delay, 0),
    );
    return () => clearTimeout(timer);
  }, [accessToken, tokenExpiresAt]);

  if (booting) {
    // Visually matches app.json's native splash (same background color) so
    // the handoff from native splash to this JS screen is imperceptible.
    return (
      <View style={styles.boot}>
        <Text style={styles.bootBrand}>Oasis Staff</Text>
        <ActivityIndicator size="large" color={colors.accent} style={styles.bootSpinner} />
      </View>
    );
  }

  const isAuthenticated = !!accessToken && !!employeeId;

  return (
    <ErrorBoundary>
      <NavigationContainer>
        <KioskGuard>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            {isAuthenticated ? (
              <>
                <Stack.Screen name="Calculator" component={CalculatorScreen} />
                <Stack.Screen name="Settings" component={SettingsScreen} />
                <Stack.Screen name="QueuedOrders" component={QueuedOrdersScreen} />
                <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
              </>
            ) : (
              <Stack.Screen name="Login" component={LoginScreen} />
            )}
          </Stack.Navigator>
        </KioskGuard>
      </NavigationContainer>
      <AppAlert />
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  boot: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.bg },
  bootBrand: {
    color: colors.text,
    fontSize: fontSize.heading,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 20,
  },
  bootSpinner: { marginTop: 4 },
});
