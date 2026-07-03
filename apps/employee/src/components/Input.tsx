import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { colors, radii, spacing, fontSize } from '../theme';

interface InputProps extends TextInputProps {
  size?: 'md' | 'sm';
}

export function Input({ size = 'md', style, placeholderTextColor, ...rest }: InputProps) {
  return (
    <TextInput
      style={[styles.base, size === 'sm' && styles.small, style]}
      placeholderTextColor={placeholderTextColor ?? colors.textDim}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surfaceHigh,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md + 1,
    paddingVertical: spacing.md - 1,
    color: colors.text,
    fontSize: fontSize.bodyLg,
  },
  small: {
    paddingVertical: spacing.sm,
    fontSize: fontSize.body,
  },
});
