import { bootstrapEmployeeProfile } from '@/services/employee.service';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { KioskGuard } from '../kiosk/KioskGuard';
import { CalculatorScreen } from '../screens/CalculatorScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { useAuthStore } from '../store/auth.store';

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
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const isAuthenticated = !!accessToken && !!employeeId;

  return (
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
  );
}
