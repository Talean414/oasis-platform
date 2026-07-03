import { bootstrapEmployeeProfile } from '@/services/employee.service';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { KioskGuard } from '../kiosk/KioskGuard';
import { CalculatorScreen } from '../screens/CalculatorScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { useAuthStore } from '../store/auth.store';
import { colors } from '../theme';

export type RootStackParamList = {
  Login: undefined;
  Calculator: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const { accessToken, employeeId } = useAuthStore();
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

  if (booting) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator size="large" color={colors.accent} />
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
              <Stack.Screen name="Calculator" component={CalculatorScreen} />
            ) : (
              <Stack.Screen name="Login" component={LoginScreen} />
            )}
          </Stack.Navigator>
        </KioskGuard>
      </NavigationContainer>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  boot: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.bg },
});
