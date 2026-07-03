import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';
import { useSettingsStore } from '../store/settings.store';
import { colors, getAccent, radii, spacing, fontSize } from '../theme';

type Variant = 'primary' | 'success' | 'successOutline' | 'outline' | 'danger';
type StaticVariant = Exclude<Variant, 'primary'>;

interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  title: string;
  variant?: Variant;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle; // layout-only overrides (flex, marginTop) — merged after variant styling
}

export function Button({
  title,
  variant = 'primary',
  loading = false,
  fullWidth = false,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const accentTheme = useSettingsStore((s) => s.accentTheme);
  const isDisabled = disabled || loading;
  const variantStyle =
    variant === 'primary'
      ? {
          container: { backgroundColor: getAccent(accentTheme).accent },
          text: { color: colors.white },
        }
      : variantStyles[variant as StaticVariant];

  return (
    <TouchableOpacity
      style={[
        styles.base,
        variantStyle.container,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
      disabled={isDisabled}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.text.color as string} />
      ) : (
        <Text style={[styles.text, variantStyle.text]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: { alignSelf: 'stretch' },
  disabled: { opacity: 0.5 },
  text: { fontSize: fontSize.bodyLg, fontWeight: '700' },
});

const variantStyles: Record<StaticVariant, { container: ViewStyle; text: TextStyle }> = {
  success: {
    container: { backgroundColor: colors.green },
    text: { color: '#000' },
  },
  successOutline: {
    container: { backgroundColor: colors.greenDim, borderWidth: 1, borderColor: colors.greenBorder },
    text: { color: colors.green },
  },
  outline: {
    container: { backgroundColor: colors.surfaceHigh, borderWidth: 1, borderColor: colors.border },
    text: { color: colors.text },
  },
  danger: {
    container: { backgroundColor: colors.surfaceHigh, borderWidth: 1, borderColor: colors.border },
    text: { color: colors.red },
  },
};
