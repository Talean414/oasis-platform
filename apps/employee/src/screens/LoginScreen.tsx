import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { showAlert } from '../services/alert.service';
import { login } from '../services/auth.service';
import { colors, fontSize, spacing } from '../theme';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [branchId, setBranchId] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin() {
    if (!email || !password || !branchId) {
      showAlert('Missing fields', 'Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      await login({ email, password, branchId });
      // Navigation handled by root navigator watching accessToken in store
    } catch (err: any) {
      const message =
        err?.response?.data?.message ?? 'Login failed. Check your credentials.';
      showAlert('Login failed', message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Card style={styles.card}>
        <Text style={styles.brand}>Oasis Staff</Text>
        <Text style={styles.subtitle}>Sign in to your branch</Text>

        <Input
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <View style={styles.passwordContainer}>
          <Input
            style={styles.passwordInput}
            placeholder="Password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={styles.eyeText}>
              {showPassword ? '🙈' : '👁'}
            </Text>
          </TouchableOpacity>
        </View>

        <Input
          placeholder="Branch ID"
          autoCapitalize="none"
          value={branchId}
          onChangeText={setBranchId}
        />

        <Button
          title="Sign in"
          onPress={handleLogin}
          loading={loading}
          style={styles.submitButton}
        />
      </Card>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  card: {
    padding: spacing.xl + 4,
    gap: spacing.md + 2,
  },
  brand: {
    color: colors.text,
    fontSize: fontSize.display,
    fontWeight: '700',
    marginBottom: 2,
  },
  subtitle: {
    color: colors.textMid,
    fontSize: fontSize.bodyLg - 1,
    marginBottom: spacing.sm,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceHigh,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  passwordInput: {
    flex: 1,
    borderWidth: 0,
    backgroundColor: 'transparent',
  },
  eyeIcon: {
    padding: spacing.md + 2,
  },
  eyeText: {
    fontSize: 20,
  },
  submitButton: {
    marginTop: 4,
  },
});
