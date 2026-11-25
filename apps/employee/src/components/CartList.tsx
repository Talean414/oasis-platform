import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CartItem, Mode } from '../types/order';
import { useSettingsStore } from '../store/settings.store';
import { colors, fontSize, getFontSize, radii, spacing } from '../theme';
import { Input } from './Input';

interface CartListProps {
  cart: CartItem[];
  mode: Mode;
  pairingErrors: string[];
  pairingWarnings: string[];
  // Read-only mode (used by OrderReviewModal) hides all edit/remove actions
  // and shows every group fully expanded — nothing else about the layout
  // changes, so the review screen looks like the cart it's confirming.
  readOnly?: boolean;
  editingId?: string | null;
  editQty?: string;
  editPrice?: string;
  editReason?: string;
  onOpenEdit?: (item: CartItem) => void;
  onCancelEdit?: () => void;
  onSaveEdit?: (itemId: string) => void;
  onRemoveItem?: (id: string) => void;
  onEditQtyChange?: (value: string) => void;
  onEditPriceChange?: (value: string) => void;
  onEditReasonChange?: (value: string) => void;
}

interface ProductGroup {
  productId: string;
  productName: string;
  items: CartItem[];
  totalQty: number;
  totalPrice: number;
  sizeLabel: string;
}

function groupCart(cart: CartItem[]): ProductGroup[] {
  const order: string[] = [];
  const byProduct = new Map<string, CartItem[]>();

  for (const item of cart) {
    if (!byProduct.has(item.product.id)) {
      byProduct.set(item.product.id, []);
      order.push(item.product.id);
    }
    byProduct.get(item.product.id)!.push(item);
  }

  return order.map((productId) => {
    const items = byProduct.get(productId)!;
    const sizes = items
      .map((i) => parseInt(i.variant.size, 10))
      .filter((n) => !isNaN(n));
    const sizeLabel =
      sizes.length === items.length && sizes.length > 0
        ? sizes.length > 1
          ? `${Math.min(...sizes)}–${Math.max(...sizes)}`
          : String(sizes[0])
        : items.map((i) => i.variant.size).join(', ');

    return {
      productId,
      productName: items[0].product.name,
      items,
      totalQty: items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: items.reduce((sum, i) => sum + i.total, 0),
      sizeLabel,
    };
  });
}

export function CartList({
  cart,
  mode,
  pairingErrors,
  pairingWarnings,
  readOnly = false,
  editingId = null,
  editQty = '',
  editPrice = '',
  editReason = '',
  onOpenEdit,
  onCancelEdit,
  onSaveEdit,
  onRemoveItem,
  onEditQtyChange,
  onEditPriceChange,
  onEditReasonChange,
}: CartListProps) {
  const groups = groupCart(cart);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const fontScale = useSettingsStore((s) => s.fontScale);
  const fs = getFontSize(fontScale);

  // Auto-expand the group containing the item currently being edited,
  // otherwise its edit panel would be hidden behind a collapsed header.
  useEffect(() => {
    if (!editingId) return;
    const owner = cart.find((c) => c.id === editingId);
    if (owner) setExpanded((prev) => ({ ...prev, [owner.product.id]: true }));
  }, [editingId, cart]);

  function toggleGroup(productId: string) {
    setExpanded((prev) => ({ ...prev, [productId]: !prev[productId] }));
  }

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

      {groups.map((group) => {
        // Collapse/expand behaves the same in read-only mode (used by
        // OrderReviewModal) as in the editable cart — only the row-level
        // edit/remove actions are hidden, not the grouping itself. Forcing
        // every group open in review mode is what made large orders look
        // congested there.
        const isExpanded = !!expanded[group.productId] || group.items.length === 1;
        const canToggle = group.items.length > 1;

        return (
          <View key={group.productId} style={styles.groupCard}>
            <TouchableOpacity
              style={styles.groupHeader}
              onPress={() => canToggle && toggleGroup(group.productId)}
              activeOpacity={canToggle ? 0.7 : 1}
            >
              {canToggle && (
                <Text style={styles.groupChevron}>{isExpanded ? '▾' : '▸'}</Text>
              )}
              <View style={styles.groupInfo}>
                <Text style={[styles.groupName, { fontSize: fs.bodyLg }]}>{group.productName}</Text>
                <Text style={[styles.groupMeta, { fontSize: fs.body }]}>
                  {group.items.length > 1
                    ? `Sizes ${group.sizeLabel} · ${group.items.length} sizes · ${group.totalQty} pairs`
                    : `Size ${group.sizeLabel} · ${group.totalQty} pairs`}
                </Text>
              </View>
              <Text style={[styles.groupTotal, { fontSize: fs.bodyLg }]}>KES {group.totalPrice.toLocaleString()}</Text>
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.groupBody}>
                {group.items.map((item, index) => {
                  const isEditing = editingId === item.id;
                  const editedQty = parseInt(editQty, 10) || 0;
                  // RETAIL negotiation (D1): floor = 50% of listed, rounded up.
                  const listed = item.retailPrice ?? 0;
                  const floor = Math.ceil(listed * 0.5);
                  const parsedPrice = Number(editPrice);
                  const priceValid =
                    mode !== 'RETAIL' ||
                    (editPrice.trim() !== '' && Number.isFinite(parsedPrice) && parsedPrice >= floor && parsedPrice <= listed);
                  const editedTotal = editedQty * (mode === 'RETAIL' && editPrice.trim() !== '' && Number.isFinite(parsedPrice) ? parsedPrice : item.selectedPrice);

                  return (
                    <View key={item.id} style={[styles.cartRow, isEditing && styles.cartRowEditing]}>
                      <View style={styles.cartRowMain}>
                        <View style={styles.cartRowIndex}>
                          <Text style={styles.cartRowIndexText}>{index + 1}</Text>
                        </View>
                        <View style={styles.cartRowInfo}>
                          <Text style={[styles.cartRowSku, { fontSize: fs.label }]}>
                            {item.variant.sku} · size {item.variant.size}
                          </Text>
                          <Text style={[styles.cartRowMeta, { fontSize: fs.body }]}>
                            {item.quantity} × KES {item.selectedPrice.toLocaleString()}
                          </Text>
                        </View>
                        <View style={styles.cartRowRight}>
                          <Text style={[styles.cartRowTotal, { fontSize: fs.bodyLg }]}>KES {item.total.toLocaleString()}</Text>
                          {!readOnly && (
                            <View style={styles.cartRowActions}>
                              {isEditing ? (
                                <TouchableOpacity onPress={onCancelEdit} hitSlop={6}>
                                  <Text style={styles.actionCancel}>Cancel</Text>
                                </TouchableOpacity>
                              ) : (
                                <>
                                  <TouchableOpacity onPress={() => onOpenEdit?.(item)} hitSlop={6}>
                                    <Text style={styles.actionEdit}>Edit</Text>
                                  </TouchableOpacity>
                                  <Text style={styles.actionDivider}>·</Text>
                                  <TouchableOpacity onPress={() => onRemoveItem?.(item.id)} hitSlop={6}>
                                    <Text style={styles.actionRemove}>Remove</Text>
                                  </TouchableOpacity>
                                </>
                              )}
                            </View>
                          )}
                        </View>
                      </View>

                      {!readOnly && isEditing && (
                        <View style={styles.editPanel}>
                          <View style={styles.editPanelDivider} />
                          <Text style={styles.editPanelTitle}>Edit item</Text>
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
                          {mode === 'RETAIL' && (
                            <>
                              <View style={styles.editField}>
                                <Text style={styles.editFieldLabel}>
                                  Negotiated price (listed KES {listed.toLocaleString()} · floor KES {floor.toLocaleString()})
                                </Text>
                                <Input
                                  keyboardType="decimal-pad"
                                  value={editPrice}
                                  onChangeText={onEditPriceChange}
                                  placeholder={String(item.selectedPrice)}
                                />
                                {editPrice.trim() !== '' && !priceValid && (
                                  <Text style={styles.editPriceError}>
                                    {parsedPrice > listed
                                      ? 'Cannot charge above the listed price.'
                                      : `Below the 50% floor — charge at least KES ${floor.toLocaleString()}, or use an admin-approved discount.`}
                                  </Text>
                                )}
                                {item.selectedPrice !== listed && (
                                  <Text style={styles.editPriceNote}>Negotiated from KES {listed.toLocaleString()}</Text>
                                )}
                              </View>
                              <View style={styles.editField}>
                                <Text style={styles.editFieldLabel}>Reason (optional)</Text>
                                <Input
                                  value={editReason}
                                  onChangeText={onEditReasonChange}
                                  placeholder="e.g. customer offered KES 1000"
                                />
                              </View>
                            </>
                          )}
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
                            <TouchableOpacity
                              style={[styles.editSaveBtn, !priceValid && styles.editSaveBtnDisabled]}
                              onPress={() => priceValid && onSaveEdit?.(item.id)}
                              disabled={!priceValid}
                            >
                              <Text style={styles.editSaveText}>Save changes</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      )}
                    </View>
                  );
                })}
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
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg - 2,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  groupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md + 2,
  },
  groupChevron: { color: colors.textDim, fontSize: fontSize.body, width: 14 },
  groupInfo: { flex: 1 },
  groupName: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '600' },
  groupMeta: { color: colors.textDim, fontSize: fontSize.body, marginTop: 2 },
  groupTotal: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  groupBody: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.sm,
    gap: spacing.sm,
  },
  cartRow: { backgroundColor: colors.surfaceHigh, borderRadius: radii.lg - 4, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  cartRowEditing: { borderColor: colors.accentBorder },
  cartRowMain: { flexDirection: 'row', padding: spacing.md, gap: spacing.md },
  cartRowIndex: { width: 22, height: 22, borderRadius: 11, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  cartRowIndexText: { color: colors.textMid, fontSize: fontSize.caption, fontWeight: '700' },
  cartRowInfo: { flex: 1 },
  cartRowSku: { color: colors.textMid, fontSize: fontSize.label },
  cartRowMeta: { color: colors.textDim, fontSize: fontSize.body, marginTop: 4 },
  cartRowRight: { alignItems: 'flex-end', justifyContent: 'space-between' },
  cartRowTotal: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  cartRowActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs + 2 },
  actionEdit: { color: colors.accent, fontSize: fontSize.caption, fontWeight: '600' },
  actionDivider: { color: colors.textDim, fontSize: fontSize.caption },
  actionRemove: { color: colors.red, fontSize: fontSize.caption, fontWeight: '600' },
  actionCancel: { color: colors.textMid, fontSize: fontSize.caption, fontWeight: '600' },
  editPanel: { backgroundColor: colors.surface, padding: spacing.md + 2, gap: spacing.md },
  editPanelDivider: { height: 1, backgroundColor: colors.border, position: 'absolute', top: 0, left: spacing.md + 2, right: spacing.md + 2 },
  editPanelTitle: { color: colors.text, fontSize: fontSize.body, fontWeight: '700' },
  editField: { gap: spacing.xs + 2 },
  editFieldLabel: { color: colors.textMid, fontSize: fontSize.caption },
  editPreviewRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  editPreviewLabel: { color: colors.textMid, fontSize: fontSize.body },
  editPreviewValue: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  editActions: { flexDirection: 'row', gap: spacing.md - 2, marginTop: spacing.xs },
  editPriceError: { color: colors.red, fontSize: fontSize.caption, marginTop: spacing.xs },
  editPriceNote: { color: colors.amber, fontSize: fontSize.caption, marginTop: spacing.xs },
  editSaveBtnDisabled: { opacity: 0.5 },
  editDiscardBtn: { flex: 1, backgroundColor: colors.surface, borderRadius: radii.md - 2, borderWidth: 1, borderColor: colors.border, paddingVertical: spacing.md - 2, alignItems: 'center' },
  editDiscardText: { color: colors.textMid, fontSize: fontSize.bodyLg - 1, fontWeight: '600' },
  editSaveBtn: { flex: 1, backgroundColor: colors.accent, borderRadius: radii.md - 2, paddingVertical: spacing.md - 2, alignItems: 'center' },
  editSaveText: { color: colors.white, fontSize: fontSize.bodyLg - 1, fontWeight: '600' },
});
