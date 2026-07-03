import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from './Button';
import { colors, fontSize, spacing } from '../theme';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

// A crash anywhere below this (search, cart, socket handling, etc.) used to
// take down the whole app with no recovery — bad on a live POS terminal.
// This catches it and offers a way back in instead of a dead screen.
export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Unhandled error in employee app:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.subtitle}>
            The app hit an unexpected error. Restarting the screen should fix it.
          </Text>
          <Button
            title="Restart"
            onPress={() => this.setState({ hasError: false })}
            style={styles.button}
          />
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  title: { color: colors.text, fontSize: fontSize.heading, fontWeight: '700' },
  subtitle: { color: colors.textMid, fontSize: fontSize.bodyLg - 1, textAlign: 'center' },
  button: { marginTop: spacing.md, minWidth: 160 },
});
