import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../app';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { showAlert } from '../services/alert.service';
import { useAuthStore } from '../store/auth.store';
import { AccentTheme, FontScale, GridDensity, colors, fontSize, getAccent, radii, spacing } from '../theme';
import { useSettingsStore } from '../store/settings.store';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

const ACCENT_OPTIONS: { value: AccentTheme; label: string }[] = [
  { value: 'indigo', label: 'Indigo' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'rose', label: 'Rose' },
  { value: 'amber', label: 'Amber' },
];

const FONT_SCALE_OPTIONS: { value: FontScale; label: string }[] = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
];

const DENSITY_OPTIONS: { value: GridDensity; label: string }[] = [
  { value: 'compact', label: 'Compact' },
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'spacious', label: 'Spacious' },
];

export function SettingsScreen({ navigation }: Props) {
  const { employeeName, role, branchId, clear } = useAuthStore();
  const { accentTheme, fontScale, gridDensity, setAccentTheme, setFontScale, setGridDensity } =
    useSettingsStore();
  const accent = getAccent(accentTheme);

  function handleLogout() {
    showAlert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: clear },
    ]);
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Text style={[styles.back, { color: accent.accent }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <Card>
        <Text style={styles.sectionLabel}>Profile</Text>
        <Text style={styles.profileName}>{employeeName ?? 'Staff'}</Text>
        <Text style={styles.profileMeta}>{role ?? 'Employee'} · Branch {branchId ?? '—'}</Text>
        <TouchableOpacity
          style={styles.historyRow}
          onPress={() => navigation.navigate('OrderHistory')}
        >
          <Text style={[styles.historyRowText, { color: accent.accent }]}>Order history</Text>
          <Text style={styles.historyRowChevron}>›</Text>
        </TouchableOpacity>
        <Button title="Logout" variant="danger" onPress={handleLogout} />
      </Card>

      <Card>
        <Text style={styles.sectionLabel}>Appearance</Text>
        <View style={styles.swatchRow}>
          {ACCENT_OPTIONS.map((opt) => {
            const optAccent = getAccent(opt.value);
            const active = accentTheme === opt.value;
            return (
              <TouchableOpacity
                key={opt.value}
                style={styles.swatchWrap}
                onPress={() => setAccentTheme(opt.value)}
              >
                <View
                  style={[
                    styles.swatch,
                    { backgroundColor: optAccent.accent },
                    active && styles.swatchActive,
                  ]}
                />
                <Text style={styles.swatchLabel}>{opt.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionLabel}>Text size</Text>
        <View style={styles.segmented}>
          {FONT_SCALE_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[
                styles.segment,
                fontScale === opt.value && { backgroundColor: accent.accent },
              ]}
              onPress={() => setFontScale(opt.value)}
            >
              <Text
                style={[
                  styles.segmentText,
                  fontScale === opt.value && styles.segmentTextActive,
                ]}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionLabel}>Calculator density</Text>
        <View style={styles.segmented}>
          {DENSITY_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[
                styles.segment,
                gridDensity === opt.value && { backgroundColor: accent.accent },
              ]}
              onPress={() => setGridDensity(opt.value)}
            >
              <Text
                style={[
                  styles.segmentText,
                  gridDensity === opt.value && styles.segmentTextActive,
                ]}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingTop: spacing.xl + 24, gap: spacing.md + 2 },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
  back: { fontSize: fontSize.bodyLg, fontWeight: '600' },
  title: { color: colors.text, fontSize: fontSize.heading, fontWeight: '700' },
  sectionLabel: {
    color: colors.textDim,
    fontSize: fontSize.label,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  profileName: { color: colors.text, fontSize: fontSize.title, fontWeight: '700' },
  profileMeta: { color: colors.textMid, fontSize: fontSize.body },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginVertical: spacing.xs,
  },
  historyRowText: { fontSize: fontSize.bodyLg, fontWeight: '600' },
  historyRowChevron: { color: colors.textDim, fontSize: fontSize.title },
  swatchRow: { flexDirection: 'row', gap: spacing.lg },
  swatchWrap: { alignItems: 'center', gap: spacing.xs },
  swatch: { width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: 'transparent' },
  swatchActive: { borderColor: colors.text },
  swatchLabel: { color: colors.textMid, fontSize: fontSize.caption },
  segmented: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceHigh,
    borderRadius: radii.md,
    padding: 3,
    borderWidth: 1,
    borderColor: colors.border,
  },
  segment: { flex: 1, paddingVertical: spacing.sm, borderRadius: radii.sm, alignItems: 'center' },
  segmentText: { color: colors.textMid, fontSize: fontSize.body, fontWeight: '600' },
  segmentTextActive: { color: colors.white },
});
