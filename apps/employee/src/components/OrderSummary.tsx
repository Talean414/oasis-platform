import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CartItem, Mode } from '../types/order';
import { useSettingsStore } from '../store/settings.store';
import { useFeaturesStore } from '../store/features.store';
import { colors, fontSize, getFontSize, radii, spacing } from '../theme';
import { Input } from './Input';
import { CashTenderPanel } from './CashTenderPanel';
import { MpesaTenderPanel } from './MpesaTenderPanel';
import { DiscountPanel } from './DiscountPanel';

interface SentOrder {
  items: CartItem[];
  total: number;
  mode: Mode;
  sentAt: string;
  queued?: boolean;
  // Server id of the created order. Only present once the order has synced,
  // because payments are recorded against it.
  orderId?: string;
  // VAT contained in the (VAT-inclusive) total, from the server. Decimal string.
  vatAmount?: string;
}

interface OrderSummaryProps {
  notes: string;
  showNotes: boolean;
  onToggleNotes: () => void;
  onNotesChange: (value: string) => void;
  cartTotal: number;
  cartCount: number;
  isOnline: boolean;
  submitting: boolean;
  validatingPairing: boolean;
  onSubmit: () => void;
  sentOrder: SentOrder | null;
  onNewOrder: () => void;
}

export function OrderSummary({
  notes,
  showNotes,
  onToggleNotes,
  onNotesChange,
  cartTotal,
  cartCount,
  isOnline,
  submitting,
  validatingPairing,
  onSubmit,
  sentOrder,
  onNewOrder,
}: OrderSummaryProps) {
  const fontScale = useSettingsStore((s) => s.fontScale);
  const fs = getFontSize(fontScale);
  // VAT line on the receipt is part of the S5 receipts feature, behind its flag.
  const showVat = useFeaturesStore((st) => st.isOn('pos.receipts'));

  return (
    <>
      {cartCount > 0 && (
        <View style={{ gap: spacing.md }}>
          <TouchableOpacity style={styles.notesToggle} onPress={onToggleNotes}>
            <Text style={[styles.notesToggleText, { fontSize: fs.body }]}>
              {showNotes ? '▾ Hide note' : '▸ Add a note to admin'}
            </Text>
          </TouchableOpacity>
          {showNotes && (
            <Input
              style={styles.notesInput}
              placeholder="e.g. Customer wants delivery..."
              multiline
              numberOfLines={3}
              value={notes}
              onChangeText={onNotesChange}
            />
          )}

          <View style={styles.grandTotalRow}>
            <Text style={[styles.grandTotalLabel, { fontSize: fs.heading - 4 }]}>Grand total</Text>
            <Text style={[styles.grandTotalValue, { fontSize: fs.heading }]}>KES {cartTotal.toLocaleString()}</Text>
          </View>

          <TouchableOpacity
            style={[styles.submitBtn, (submitting || validatingPairing) && styles.submitBtnDisabled]}
            onPress={onSubmit}
            disabled={submitting || validatingPairing}
          >
            {submitting || validatingPairing ? (
              <ActivityIndicator color="#000" />
            ) : (
              <Text style={[styles.submitBtnText, { fontSize: fs.title - 1 }]}>
                {isOnline
                  ? `Send to admin · ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`
                  : `Queue order · ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      {sentOrder && (
        <View style={[styles.receiptCard, sentOrder.queued && styles.receiptCardQueued]}>
          <View style={styles.receiptHeader}>
            <View style={[styles.receiptBadge, sentOrder.queued && styles.receiptBadgeQueued]}>
              <Text style={[styles.receiptBadgeText, sentOrder.queued && { color: colors.amber }]}>
                {sentOrder.queued ? '⏳ Queued' : '✓ Sent'}
              </Text>
            </View>
            <Text style={styles.receiptTime}>{sentOrder.sentAt}</Text>
            <Text style={styles.receiptMode}>{sentOrder.mode}</Text>
          </View>
          {sentOrder.queued && (
            <Text style={styles.receiptQueuedHint}>Will send automatically when connection returns</Text>
          )}
          <Text style={styles.receiptHint}>Preserved for reference · tap New order to start again</Text>
          {sentOrder.items.map((item, index) => (
            <View key={item.id} style={styles.receiptRow}>
              <Text style={styles.receiptRowNum}>{index + 1}.</Text>
              <View style={styles.receiptRowInfo}>
                <Text style={styles.receiptRowName}>
                  {item.product.name} · size {item.variant.size}
                </Text>
                <Text style={styles.receiptRowMeta}>
                  {item.quantity} × KES {item.selectedPrice.toLocaleString()}
                </Text>
              </View>
              <Text style={styles.receiptRowTotal}>KES {item.total.toLocaleString()}</Text>
            </View>
          ))}
          <View style={styles.receiptTotalRow}>
            <Text style={styles.receiptTotalLabel}>Total</Text>
            <Text style={[styles.receiptTotalValue, sentOrder.queued && { color: colors.amber }]}>
              KES {sentOrder.total.toLocaleString()}
            </Text>
          </View>
          {showVat && !sentOrder.queued && sentOrder.vatAmount !== undefined && (
            <Text style={styles.receiptHint}>
              Includes VAT 16%: KES {Number(sentOrder.vatAmount).toLocaleString('en-KE', { minimumFractionDigits: 2 })}
            </Text>
          )}
          {!sentOrder.queued && sentOrder.orderId && (
            <DiscountPanel orderId={sentOrder.orderId} />
          )}
          {!sentOrder.queued && sentOrder.orderId && (
            <CashTenderPanel orderId={sentOrder.orderId} />
          )}
          {!sentOrder.queued && sentOrder.orderId && (
            <MpesaTenderPanel orderId={sentOrder.orderId} />
          )}
          <TouchableOpacity style={styles.newOrderBtn} onPress={onNewOrder}>
            <Text style={styles.newOrderBtnText}>New order</Text>
          </TouchableOpacity>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  notesToggle: { alignSelf: 'flex-start', paddingVertical: spacing.xs },
  notesToggleText: { color: colors.accent, fontSize: fontSize.body, fontWeight: '600' },
  notesInput: { textAlignVertical: 'top' },
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md + 2,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    marginTop: spacing.sm,
  },
  grandTotalLabel: { color: colors.text, fontSize: fontSize.heading - 4, fontWeight: '700' },
  grandTotalValue: { color: colors.green, fontSize: fontSize.heading, fontWeight: '800' },
  submitBtn: { backgroundColor: colors.green, borderRadius: radii.md, paddingVertical: spacing.lg - 2, alignItems: 'center' },
  submitBtnDisabled: { opacity: 0.7 },
  submitBtnText: { color: '#000', fontSize: fontSize.title - 1, fontWeight: '800' },
  receiptCard: { backgroundColor: colors.surface, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, gap: spacing.md },
  receiptCardQueued: { backgroundColor: colors.amberDim, borderColor: colors.amberBorder },
  receiptHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md - 2 },
  receiptBadge: { backgroundColor: colors.greenDim, borderRadius: radii.sm - 2, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderWidth: 1, borderColor: colors.greenBorder },
  receiptBadgeQueued: { backgroundColor: colors.amberDim, borderColor: colors.amberBorder },
  receiptBadgeText: { color: colors.green, fontSize: fontSize.label, fontWeight: '700', textTransform: 'uppercase' },
  receiptTime: { color: colors.textMid, fontSize: fontSize.body, flex: 1 },
  receiptMode: { color: colors.textDim, fontSize: fontSize.caption, fontWeight: '700' },
  receiptQueuedHint: { color: colors.amber, fontSize: fontSize.caption, fontStyle: 'italic' },
  receiptHint: { color: colors.textDim, fontSize: fontSize.caption, fontStyle: 'italic' },
  receiptRow: { flexDirection: 'row', gap: spacing.md - 2, alignItems: 'flex-start' },
  receiptRowNum: { color: colors.textDim, fontSize: fontSize.body, width: 16 },
  receiptRowInfo: { flex: 1 },
  receiptRowName: { color: colors.text, fontSize: fontSize.bodyLg - 1 },
  receiptRowMeta: { color: colors.textMid, fontSize: fontSize.caption, marginTop: 2 },
  receiptRowTotal: { color: colors.text, fontSize: fontSize.bodyLg - 1, fontWeight: '600' },
  receiptTotalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.border, marginTop: spacing.xs },
  receiptTotalLabel: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  receiptTotalValue: { color: colors.green, fontSize: fontSize.title - 1, fontWeight: '700' },
  newOrderBtn: { backgroundColor: colors.surfaceHigh, borderRadius: radii.md - 2, paddingVertical: spacing.md, alignItems: 'center', marginTop: spacing.sm, borderWidth: 1, borderColor: colors.border },
  newOrderBtnText: { color: colors.text, fontSize: fontSize.bodyLg - 1, fontWeight: '700' },
});
