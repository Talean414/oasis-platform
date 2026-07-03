import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CartItem, Mode } from '../types/order';
import { colors, fontSize, radii, spacing } from '../theme';
import { Input } from './Input';

interface CartListProps {
  cart: CartItem[];
  mode: Mode;
  pairingErrors: string[];
  pairingWarnings: string[];
  editingId: string | null;
  editQty: string;
  editPrice: string;
  onOpenEdit: (item: CartItem) => void;
  onCancelEdit: () => void;
  onSaveEdit: (itemId: string) => void;
  onRemoveItem: (id: string) => void;
  onEditQtyChange: (value: string) => void;
  onEditPriceChange: (value: string) => void;
}

export function CartList({
  cart,
  mode,
  pairingErrors,
  pairingWarnings,
  editingId,
  editQty,
  editPrice,
  onOpenEdit,
  onCancelEdit,
  onSaveEdit,
  onRemoveItem,
  onEditQtyChange,
  onEditPriceChange,
}: CartListProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>
        Order · {cart.length} {cart.length === 1 ? 'item' : 'items'}
      </Text>

      {pairingErrors.length > 0 && (
        <View style={styles.pairingErrorBox}>
          <Text style={styles.pairingErrorTitle}>Pairing rule violation</Text>
          {pairingErrors.map((err, i) => (
            <Text key={i} style={styles.pairingErrorText}>· {err}</Text>
          ))}
        </View>
      )}

      {pairingWarnings.length > 0 && pairingErrors.length === 0 && (
        <View style={styles.pairingWarnBox}>
          {pairingWarnings.map((w, i) => (
            <Text key={i} style={styles.pairingWarnText}>· {w}</Text>
          ))}
        </View>
      )}

      {cart.map((item, index) => {
        const isEditing = editingId === item.id;
        const editedQty = parseInt(editQty, 10) || 0;
        const editedPrice = mode === 'RETAIL' && editPrice ? parseFloat(editPrice) : item.selectedPrice;
        const editedTotal = editedQty * editedPrice;

        return (
          <View key={item.id} style={[styles.cartRow, isEditing && styles.cartRowEditing]}>
            <View style={styles.cartRowMain}>
              <View style={styles.cartRowIndex}>
                <Text style={styles.cartRowIndexText}>{index + 1}</Text>
              </View>
              <View style={styles.cartRowInfo}>
                <Text style={styles.cartRowName}>{item.product.name}</Text>
                <Text style={styles.cartRowSku}>
                  {item.variant.sku} · size {item.variant.size}
                </Text>
                <Text style={styles.cartRowMeta}>
                  {item.quantity} × KES {item.selectedPrice.toLocaleString()}
                </Text>
              </View>
              <View style={styles.cartRowRight}>
                <Text style={styles.cartRowTotal}>KES {item.total.toLocaleString()}</Text>
                <View style={styles.cartRowActions}>
                  {isEditing ? (
                    <TouchableOpacity onPress={onCancelEdit} hitSlop={6}>
                      <Text style={styles.actionCancel}>Cancel</Text>
                    </TouchableOpacity>
                  ) : (
                    <>
                      <TouchableOpacity onPress={() => onOpenEdit(item)} hitSlop={6}>
                        <Text style={styles.actionEdit}>Edit</Text>
                      </TouchableOpacity>
                      <Text style={styles.actionDivider}>·</Text>
                      <TouchableOpacity onPress={() => onRemoveItem(item.id)} hitSlop={6}>
                        <Text style={styles.actionRemove}>Remove</Text>
                      </TouchableOpacity>
                    </>
                  )}
                </View>
              </View>
            </View>

            {isEditing && (
              <View style={styles.editPanel}>
                <View style={styles.editPanelDivider} />
                <Text style={styles.editPanelTitle}>Edit item</Text>
                {mode === 'RETAIL' && (
                  <View style={styles.editField}>
                    <Text style={styles.editFieldLabel}>
                      Price · wholesale KES {item.wholesalePrice.toLocaleString()}
                    </Text>
                    <Input
                      keyboardType="numeric"
                      value={editPrice}
                      onChangeText={onEditPriceChange}
                      placeholder="Retail price"
                      selectTextOnFocus
                    />
                  </View>
                )}
                <View style={styles.editField}>
                  <Text style={styles.editFieldLabel}>Quantity</Text>
                  <Input
                    keyboardType="number-pad"
                    value={editQty}
                    onChangeText={onEditQtyChange}
                    placeholder="Quantity"
                    selectTextOnFocus
                    autoFocus
                  />
                </View>
                {editedQty > 0 && (
                  <View style={styles.editPreviewRow}>
                    <Text style={styles.editPreviewLabel}>New total</Text>
                    <Text style={styles.editPreviewValue}>KES {editedTotal.toLocaleString()}</Text>
                  </View>
                )}
                <View style={styles.editActions}>
                  <TouchableOpacity style={styles.editDiscardBtn} onPress={onCancelEdit}>
                    <Text style={styles.editDiscardText}>Discard</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.editSaveBtn} onPress={() => onSaveEdit(item.id)}>
                    <Text style={styles.editSaveText}>Save changes</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm + 2 },
  sectionLabel: {
    color: colors.textDim,
    fontSize: fontSize.label,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  pairingErrorBox: {
    backgroundColor: colors.redDim,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.redBorder,
    padding: spacing.md,
    gap: spacing.xs,
  },
  pairingErrorTitle: { color: '#fda4af', fontSize: fontSize.body, fontWeight: '700', marginBottom: spacing.xs },
  pairingErrorText: { color: '#fda4af', fontSize: fontSize.body },
  pairingWarnBox: {
    backgroundColor: colors.amberDim,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.amberBorder,
    padding: spacing.md,
    gap: spacing.xs,
  },
  pairingWarnText: { color: colors.amber, fontSize: fontSize.body },
  cartRow: { backgroundColor: colors.surface, borderRadius: radii.lg - 2, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  cartRowEditing: { borderColor: colors.accentBorder },
  cartRowMain: { flexDirection: 'row', padding: spacing.md + 2, gap: spacing.md },
  cartRowIndex: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.surfaceHigh, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  cartRowIndexText: { color: colors.textMid, fontSize: fontSize.caption, fontWeight: '700' },
  cartRowInfo: { flex: 1 },
  cartRowName: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '600' },
  cartRowSku: { color: colors.textMid, fontSize: fontSize.label, marginTop: 2 },
  cartRowMeta: { color: colors.textDim, fontSize: fontSize.body, marginTop: 4 },
  cartRowRight: { alignItems: 'flex-end', justifyContent: 'space-between' },
  cartRowTotal: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  cartRowActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs + 2 },
  actionEdit: { color: colors.accent, fontSize: fontSize.caption, fontWeight: '600' },
  actionDivider: { color: colors.textDim, fontSize: fontSize.caption },
  actionRemove: { color: colors.red, fontSize: fontSize.caption, fontWeight: '600' },
  actionCancel: { color: colors.textMid, fontSize: fontSize.caption, fontWeight: '600' },
  editPanel: { backgroundColor: colors.surfaceHigh, padding: spacing.md + 2, gap: spacing.md },
  editPanelDivider: { height: 1, backgroundColor: colors.border, position: 'absolute', top: 0, left: spacing.md + 2, right: spacing.md + 2 },
  editPanelTitle: { color: colors.text, fontSize: fontSize.body, fontWeight: '700' },
  editField: { gap: spacing.xs + 2 },
  editFieldLabel: { color: colors.textMid, fontSize: fontSize.caption },
  editPreviewRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  editPreviewLabel: { color: colors.textMid, fontSize: fontSize.body },
  editPreviewValue: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  editActions: { flexDirection: 'row', gap: spacing.md - 2, marginTop: spacing.xs },
  editDiscardBtn: { flex: 1, backgroundColor: colors.surface, borderRadius: radii.md - 2, borderWidth: 1, borderColor: colors.border, paddingVertical: spacing.md - 2, alignItems: 'center' },
  editDiscardText: { color: colors.textMid, fontSize: fontSize.bodyLg - 1, fontWeight: '600' },
  editSaveBtn: { flex: 1, backgroundColor: colors.accent, borderRadius: radii.md - 2, paddingVertical: spacing.md - 2, alignItems: 'center' },
  editSaveText: { color: colors.white, fontSize: fontSize.bodyLg - 1, fontWeight: '600' },
});
