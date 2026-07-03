import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../app';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { showAlert, showToast } from '../services/alert.service';
import {
  getQueue,
  QueuedOrder,
  removeQueuedOrder,
  resendOne,
  updateQueuedOrder,
} from '../services/order-queue.service';
import { useSettingsStore } from '../store/settings.store';
import { colors, fontSize, getAccent, radii, spacing } from '../theme';

interface QueuedItem {
  variantId: string;
  productId: string;
  variantSku: string;
  productSku: string;
  productName: string;
  size: string;
  quantity: number;
  wholesalePrice: number;
  retailPrice?: number;
  selectedPrice: number;
}

type Props = NativeStackScreenProps<RootStackParamList, 'QueuedOrders'>;

function itemTotal(item: QueuedItem) {
  return item.quantity * item.selectedPrice;
}

function orderTotal(order: QueuedOrder) {
  return (order.payload.items as QueuedItem[]).reduce((sum, i) => sum + itemTotal(i), 0);
}

export function QueuedOrdersScreen({ navigation }: Props) {
  const accentTheme = useSettingsStore((s) => s.accentTheme);
  const accent = getAccent(accentTheme);
  const [queue, setQueue] = useState<QueuedOrder[]>(getQueue());
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editing, setEditing] = useState<{ orderId: string; itemIndex: number } | null>(null);
  const [editQty, setEditQty] = useState('');
  const [resendingId, setResendingId] = useState<string | null>(null);

  function refresh() {
    setQueue(getQueue());
  }

  function handleEditItem(orderId: string, index: number, current: QueuedItem) {
    setEditing({ orderId, itemIndex: index });
    setEditQty(String(current.quantity));
  }

  function handleSaveItem(order: QueuedOrder) {
    if (!editing) return;
    const qty = parseInt(editQty, 10);
    if (!qty || qty < 1) {
      showAlert('Invalid quantity', 'Quantity must be at least 1.');
      return;
    }
    const items = [...(order.payload.items as QueuedItem[])];
    items[editing.itemIndex] = { ...items[editing.itemIndex], quantity: qty };
    updateQueuedOrder(order.id, { ...order.payload, items });
    setEditing(null);
    setEditQty('');
    refresh();
  }

  function handleRemoveItem(order: QueuedOrder, index: number) {
    const items = (order.payload.items as QueuedItem[]).filter((_, i) => i !== index);
    if (items.length === 0) {
      handleCancelOrder(order.id);
      return;
    }
    updateQueuedOrder(order.id, { ...order.payload, items });
    refresh();
  }

  function handleCancelOrder(orderId: string) {
    showAlert('Cancel queued order?', 'This order will be discarded and will not be sent.', [
      { text: 'Keep it', style: 'cancel' },
      {
        text: 'Cancel order',
        style: 'destructive',
        onPress: () => {
          removeQueuedOrder(orderId);
          refresh();
        },
      },
    ]);
  }

  async function handleResend(orderId: string) {
    setResendingId(orderId);
    try {
      const result = await resendOne(orderId);
      if (result.success) {
        showToast('Order sent to admin.', 'success');
      } else {
        showToast(result.message ?? 'Could not send this order.', 'error', 5000);
      }
      refresh();
    } finally {
      setResendingId(null);
    }
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Text style={[styles.back, { color: accent.accent }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Queued orders</Text>
      </View>

      {queue.length === 0 ? (
        <Text style={styles.empty}>No orders waiting to be sent.</Text>
      ) : (
        queue.map((order) => {
          const items = order.payload.items as QueuedItem[];
          const isExpanded = expandedId === order.id;

          return (
            <Card key={order.id}>
              <TouchableOpacity
                style={styles.orderHeader}
                onPress={() => setExpandedId(isExpanded ? null : order.id)}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.orderMeta}>
                    {order.payload.orderType} · {items.length} {items.length === 1 ? 'item' : 'items'} · queued{' '}
                    {new Date(order.queuedAt).toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' })}
                  </Text>
                  <Text style={styles.orderTotal}>KES {orderTotal(order).toLocaleString()}</Text>
                </View>
                <Text style={styles.chevron}>{isExpanded ? '▾' : '▸'}</Text>
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.itemList}>
                  {items.map((item, index) => {
                    const isEditingThis = editing?.orderId === order.id && editing.itemIndex === index;
                    return (
                      <View key={`${item.variantId}-${index}`} style={styles.itemRow}>
                        <View style={styles.itemRowMain}>
                          <View style={{ flex: 1 }}>
                            <Text style={styles.itemName}>
                              {item.productName} · size {item.size}
                            </Text>
                            <Text style={styles.itemMeta}>
                              {item.quantity} × KES {item.selectedPrice.toLocaleString()}
                            </Text>
                          </View>
                          <Text style={styles.itemTotal}>KES {itemTotal(item).toLocaleString()}</Text>
                        </View>
                        {isEditingThis ? (
                          <View style={styles.editRow}>
                            <Input
                              size="sm"
                              style={styles.editInput}
                              keyboardType="number-pad"
                              value={editQty}
                              onChangeText={setEditQty}
                              autoFocus
                            />
                            <TouchableOpacity onPress={() => handleSaveItem(order)} hitSlop={6}>
                              <Text style={[styles.actionSave, { color: accent.accent }]}>Save</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setEditing(null)} hitSlop={6}>
                              <Text style={styles.actionCancel}>Cancel</Text>
                            </TouchableOpacity>
                          </View>
                        ) : (
                          <View style={styles.editRow}>
                            <TouchableOpacity onPress={() => handleEditItem(order.id, index, item)} hitSlop={6}>
                              <Text style={[styles.actionSave, { color: accent.accent }]}>Edit qty</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleRemoveItem(order, index)} hitSlop={6}>
                              <Text style={styles.actionRemove}>Remove</Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    );
                  })}

                  <View style={styles.orderActions}>
                    <Button
                      title="Cancel order"
                      variant="danger"
                      style={styles.orderActionBtn}
                      onPress={() => handleCancelOrder(order.id)}
                    />
                    <Button
                      title={resendingId === order.id ? 'Sending…' : 'Resend now'}
                      style={styles.orderActionBtn}
                      loading={resendingId === order.id}
                      onPress={() => handleResend(order.id)}
                    />
                  </View>
                </View>
              )}
            </Card>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingTop: spacing.xl + 24, gap: spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
  back: { fontSize: fontSize.bodyLg, fontWeight: '600' },
  title: { color: colors.text, fontSize: fontSize.heading, fontWeight: '700' },
  empty: { color: colors.textMid, fontSize: fontSize.bodyLg, textAlign: 'center', marginTop: spacing.xl },
  orderHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  orderMeta: { color: colors.textDim, fontSize: fontSize.label, fontWeight: '700', textTransform: 'uppercase' },
  orderTotal: { color: colors.text, fontSize: fontSize.title, fontWeight: '700', marginTop: 2 },
  chevron: { color: colors.textDim, fontSize: fontSize.title },
  itemList: { marginTop: spacing.md, gap: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.md },
  itemRow: {
    backgroundColor: colors.surfaceHigh,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  itemRowMain: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  itemName: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
  itemMeta: { color: colors.textDim, fontSize: fontSize.caption, marginTop: 2 },
  itemTotal: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  editRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  editInput: { width: 70 },
  actionSave: { fontSize: fontSize.caption, fontWeight: '700' },
  actionCancel: { color: colors.textMid, fontSize: fontSize.caption, fontWeight: '600' },
  actionRemove: { color: colors.red, fontSize: fontSize.caption, fontWeight: '600' },
  orderActions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs },
  orderActionBtn: { flex: 1 },
});
