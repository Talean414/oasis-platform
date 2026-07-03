import React from 'react';
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSettingsStore } from '../store/settings.store';
import { colors, fontSize, getAccent, radii, spacing } from '../theme';
import { CartItem, Mode } from '../types/order';
import { Button } from './Button';
import { CartList } from './CartList';

interface OrderReviewModalProps {
  visible: boolean;
  cart: CartItem[];
  mode: Mode;
  notes: string;
  pairingWarnings: string[];
  submitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// The one-more-tap confirmation between "tap send" and the order actually
// hitting the server — folds in the pairing-warning notice that used to be
// a separate stacked Alert, so there's a single review step, not two.
export function OrderReviewModal({
  visible,
  cart,
  mode,
  notes,
  pairingWarnings,
  submitting,
  onConfirm,
  onCancel,
}: OrderReviewModalProps) {
  const accentTheme = useSettingsStore((s) => s.accentTheme);
  const accent = getAccent(accentTheme);
  const grandTotal = cart.reduce((sum, i) => sum + i.total, 0);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>Review order</Text>
            <Text style={[styles.modeTag, { color: accent.accent }]}>{mode}</Text>
          </View>

          <ScrollView style={styles.body} contentContainerStyle={{ gap: spacing.md }}>
            <CartList
              cart={cart}
              mode={mode}
              pairingErrors={[]}
              pairingWarnings={pairingWarnings}
              readOnly
            />

            {!!notes.trim() && (
              <View style={styles.notesBox}>
                <Text style={styles.notesLabel}>Note to admin</Text>
                <Text style={styles.notesText}>{notes}</Text>
              </View>
            )}
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Grand total</Text>
              <Text style={styles.totalValue}>KES {grandTotal.toLocaleString()}</Text>
            </View>
            <View style={styles.actions}>
              <Button title="Back" variant="outline" style={styles.actionBtn} onPress={onCancel} disabled={submitting} />
              <Button
                title={submitting ? 'Sending…' : 'Confirm & send'}
                style={styles.actionBtn}
                onPress={onConfirm}
                loading={submitting}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.bg,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    maxHeight: '88%',
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: { color: colors.text, fontSize: fontSize.heading, fontWeight: '700' },
  modeTag: { fontSize: fontSize.label, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  body: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  notesBox: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: 4,
  },
  notesLabel: { color: colors.textDim, fontSize: fontSize.label, fontWeight: '700', textTransform: 'uppercase' },
  notesText: { color: colors.textMid, fontSize: fontSize.body },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { color: colors.textMid, fontSize: fontSize.bodyLg },
  totalValue: { color: colors.text, fontSize: fontSize.heading, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: spacing.md },
  actionBtn: { flex: 1 },
});
