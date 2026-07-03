import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, radii, spacing } from '../theme';

type Tone = 'accent' | 'green' | 'amber' | 'red';

interface BadgeProps {
  label: string;
  tone?: Tone;
  uppercase?: boolean;
}

const toneStyles: Record<Tone, { bg: string; border: string; text: string }> = {
  accent: { bg: colors.accentDim, border: colors.accentBorder, text: colors.accent },
  green: { bg: colors.greenDim, border: colors.greenBorder, text: colors.green },
  amber: { bg: colors.amberDim, border: colors.amberBorder, text: colors.amber },
  red: { bg: colors.redDim, border: colors.redBorder, text: colors.red },
};

export function Badge({ label, tone = 'accent', uppercase = false }: BadgeProps) {
  const t = toneStyles[tone];
  return (
    <View style={[styles.base, { backgroundColor: t.bg, borderColor: t.border }]}>
      <Text style={[styles.text, { color: t.text }, uppercase && styles.uppercase]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.sm - 2,
    paddingHorizontal: spacing.sm - 1,
    paddingVertical: 3,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  text: { fontSize: fontSize.caption - 1, fontWeight: '700' },
  uppercase: { textTransform: 'uppercase', letterSpacing: 0.5 },
});
