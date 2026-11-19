import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AxiosError } from 'axios';
import { api } from '../services/api';
import { showAlert } from '../services/alert.service';
import { useFeaturesStore } from '../store/features.store';
import { colors, fontSize, radii, spacing } from '../theme';
import { Input } from './Input';

// Discounts on a sent order. A discount inside the branch threshold applies at
// once. Anything above it waits for a manager or branch admin on the admin
// app, and the till cannot take payment until that decision is made.

interface OrderItemLite {
  id: string;
  productName: string;
  quantity: number;
  total: string | number;
}

interface DiscountLite {
  id: string;
  scope: 'LINE' | 'ORDER';
  orderItemId: string | null;
  kind: 'PERCENT' | 'AMOUNT';
  value: string;
  amount: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  reason: string;
}

interface OrderLite {
  id: string;
  status: string;
  total: string;
  amountPaid?: string;
  items: OrderItemLite[];
  discounts?: DiscountLite[];
}

interface Props {
  orderId: string;
}

const PERCENT_PATTERN = /^\d{1,3}(\.\d{1,2})?$/;
const AMOUNT_PATTERN = /^\d{1,9}(\.\d{1,2})?$/;
const POLL_MS = 4000;

function kes(value: string | number): string {
  const n = typeof value === 'number' ? value : Number(value);
  return `KES ${n.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function errorText(err: unknown): string {
  const e = err as AxiosError<any>;
  const msg = e?.response?.data?.message;
  if (Array.isArray(msg)) return msg.join(' ');
  if (typeof msg === 'string') return msg;
  return 'Something went wrong. Check the connection and try again.';
}

export function DiscountPanel({ orderId }: Props) {
  const enabled = useFeaturesStore((st) => st.isOn('pos.discounts'));
  const [order, setOrder] = useState<OrderLite | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scope, setScope] = useState<'ORDER' | string>('ORDER');
  const [kind, setKind] = useState<'PERCENT' | 'AMOUNT'>('PERCENT');
  const [value, setValue] = useState('');
  const [reason, setReason] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await api.get(`/orders/${orderId}`);
      setOrder(res.data);
      setLoadError(null);
      return res.data as OrderLite;
    } catch (err) {
      setLoadError(errorText(err));
      return null;
    }
  }, [orderId]);

  useEffect(() => {
    if (enabled) load();
  }, [enabled, load]);

  const waiting = (order?.discounts ?? []).some((d) => d.status === 'PENDING');

  // While a discount waits, keep the till in step with the admin decision.
  useEffect(() => {
    if (!enabled || !waiting) {
      if (pollRef.current) clearInterval(pollRef.current);
      pollRef.current = null;
      return;
    }
    pollRef.current = setInterval(load, POLL_MS);
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
      pollRef.current = null;
    };
  }, [enabled, waiting, load]);

  if (!enabled || !order) {
    if (enabled && loadError) {
      return (
        <View style={styles.box}>
          <Text style={styles.errorText}>{loadError}</Text>
        </View>
      );
    }
    return null;
  }

  const paid = Number(order.amountPaid ?? 0) > 0;
  const canAdd = !paid && ['PENDING', 'ON_HOLD'].includes(order.status) && !waiting;

  async function submit() {
    const trimmedValue = value.trim();
    const pattern = kind === 'PERCENT' ? PERCENT_PATTERN : AMOUNT_PATTERN;
    if (!pattern.test(trimmedValue) || Number(trimmedValue) <= 0) {
      setInputError(
        kind === 'PERCENT'
          ? 'Enter a percent, e.g. 10 or 7.5'
          : 'Enter a KES amount, e.g. 150 or 150.00',
      );
      return;
    }
    if (kind === 'PERCENT' && Number(trimmedValue) > 100) {
      setInputError('A percent cannot be more than 100');
      return;
    }
    if (reason.trim().length < 3) {
      setInputError('Give a reason, e.g. loyalty card or damaged item');
      return;
    }
    setInputError(null);
    setSubmitting(true);
    try {
      const body: Record<string, string> = {
        scope: scope === 'ORDER' ? 'ORDER' : 'LINE',
        kind,
        value: trimmedValue,
        reason: reason.trim(),
      };
      if (scope !== 'ORDER') body.orderItemId = scope;
      const res = await api.post(`/orders/${orderId}/discounts`, body);
      setOpen(false);
      setValue('');
      setReason('');
      await load();
      if (res.data?.discount?.status === 'APPROVED') {
        showAlert('Discount applied', 'The new total is on the sale.');
      } else {
        showAlert(
          'Waiting for approval',
          'A manager or branch admin needs to approve this discount on the admin app. Payment is held until they decide.',
        );
      }
    } catch (err) {
      showAlert('Discount not added', errorText(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <View style={styles.box}>
      <View style={styles.headerRow}>
        <Text style={styles.heading}>Discounts</Text>
        {canAdd && !open && (
          <TouchableOpacity style={styles.smallBtn} onPress={() => setOpen(true)}>
            <Text style={styles.smallBtnText}>+ Add discount</Text>
          </TouchableOpacity>
        )}
      </View>

      {waiting && (
        <View style={styles.waitingBox}>
          <ActivityIndicator color={colors.amber} />
          <Text style={styles.waitingText}>
            Waiting for manager approval. Payment is on hold until it is decided.
          </Text>
        </View>
      )}

      {(order.discounts ?? []).map((d) => {
        const itemName =
          d.scope === 'LINE' ? order.items.find((i) => i.id === d.orderItemId)?.productName ?? 'Item' : 'Whole sale';
        return (
          <View key={d.id} style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowName}>
                {itemName} · {d.kind === 'PERCENT' ? `${d.value}%` : kes(d.value)}
              </Text>
              <Text style={styles.rowMeta}>{d.reason}</Text>
            </View>
            <Text
              style={[
                styles.rowStatus,
                d.status === 'APPROVED' && { color: colors.green },
                d.status === 'REJECTED' && { color: colors.red },
                d.status === 'PENDING' && { color: colors.amber },
              ]}
            >
              {d.status === 'APPROVED' ? `−${kes(d.amount)}` : d.status.toLowerCase()}
            </Text>
          </View>
        );
      })}

      {paid && (order.discounts ?? []).length === 0 && (
        <Text style={styles.hint}>Discounts can only be added before cash is taken.</Text>
      )}

      {open && (
        <View style={styles.form}>
          <Text style={styles.label}>Applies to</Text>
          <View style={styles.chips}>
            <Chip label="Whole sale" active={scope === 'ORDER'} onPress={() => setScope('ORDER')} />
            {order.items.map((item) => (
              <Chip
                key={item.id}
                label={item.productName}
                active={scope === item.id}
                onPress={() => setScope(item.id)}
              />
            ))}
          </View>

          <Text style={styles.label}>Type</Text>
          <View style={styles.chips}>
            <Chip label="Percent %" active={kind === 'PERCENT'} onPress={() => setKind('PERCENT')} />
            <Chip label="Amount KES" active={kind === 'AMOUNT'} onPress={() => setKind('AMOUNT')} />
          </View>

          <Input
            placeholder={kind === 'PERCENT' ? 'e.g. 10' : 'e.g. 150.00'}
            keyboardType="decimal-pad"
            value={value}
            onChangeText={(t) => {
              setValue(t);
              setInputError(null);
            }}
          />
          <Input
            placeholder="Reason, e.g. loyalty card"
            value={reason}
            onChangeText={(t) => {
              setReason(t);
              setInputError(null);
            }}
          />
          {inputError && <Text style={styles.errorText}>{inputError}</Text>}

          <View style={styles.formActions}>
            <TouchableOpacity style={styles.secondaryBtn} onPress={() => setOpen(false)} disabled={submitting}>
              <Text style={styles.secondaryBtnText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.primaryBtn} onPress={submit} disabled={submitting}>
              {submitting ? (
                <ActivityIndicator color="#000" />
              ) : (
                <Text style={styles.primaryBtnText}>Add discount</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity style={[styles.chip, active && styles.chipActive]} onPress={onPress}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: colors.surface, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.lg, gap: spacing.md },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heading: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  smallBtn: { backgroundColor: colors.surfaceHigh, borderRadius: radii.md - 2, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderWidth: 1, borderColor: colors.border },
  smallBtnText: { color: colors.text, fontSize: fontSize.body, fontWeight: '700' },
  waitingBox: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, backgroundColor: colors.amberDim, borderRadius: radii.md - 2, borderWidth: 1, borderColor: colors.amberBorder, padding: spacing.md },
  waitingText: { flex: 1, color: colors.amber, fontSize: fontSize.caption },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rowName: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
  rowMeta: { color: colors.textDim, fontSize: fontSize.caption },
  rowStatus: { color: colors.textMid, fontSize: fontSize.body, fontWeight: '700' },
  hint: { color: colors.textDim, fontSize: fontSize.caption, fontStyle: 'italic' },
  form: { gap: spacing.sm, borderTopWidth: 1, borderTopColor: colors.borderLight, paddingTop: spacing.md },
  label: { color: colors.textMid, fontSize: fontSize.caption, fontWeight: '700', textTransform: 'uppercase' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radii.md - 2, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surfaceHigh },
  chipActive: { borderColor: colors.green, backgroundColor: colors.greenDim },
  chipText: { color: colors.textMid, fontSize: fontSize.caption, fontWeight: '600' },
  chipTextActive: { color: colors.green },
  formActions: { flexDirection: 'row', gap: spacing.md, justifyContent: 'flex-end' },
  primaryBtn: { backgroundColor: colors.green, borderRadius: radii.md - 2, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, alignItems: 'center', minWidth: 120 },
  primaryBtnText: { color: '#000', fontSize: fontSize.body, fontWeight: '800' },
  secondaryBtn: { borderRadius: radii.md - 2, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderWidth: 1, borderColor: colors.border },
  secondaryBtnText: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
  errorText: { color: colors.red, fontSize: fontSize.caption },
});
