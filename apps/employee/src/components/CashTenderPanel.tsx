import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, Vibration, View } from 'react-native';
import { AxiosError } from 'axios';
import { api } from '../services/api';
import { showAlert } from '../services/alert.service';
import { colors, fontSize, radii, spacing } from '../theme';

// Cash tender on a sent order, like a cash drawer at the point of sale. The server works out what is
// applied and what change is due; this panel only shows it.
//
// Money is kept as strings from the server ("1200.00"). Only the typed amount
// is parsed, and it is sent back as a string, never a float.

interface OrderPaymentState {
  total: string;
  amountPaid: string;
  balanceDue: string;
  status: string;
}

interface Props {
  orderId: string;
}

const AMOUNT_PATTERN = /^\d+(\.\d{1,2})?$/;
const QUICK_AMOUNTS = [500, 1000, 2000, 5000];

function formatKes(value: string | number): string {
  const n = typeof value === 'number' ? value : Number(value);
  return `KES ${n.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function CashTenderPanel({ orderId }: Props) {
  const [order, setOrder] = useState<OrderPaymentState | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [amount, setAmount] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [lastChange, setLastChange] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await api.get(`/orders/${orderId}`);
      setOrder(res.data);
      setLoadError(null);
    } catch (err) {
      setLoadError(describeError(err));
    }
  }, [orderId]);

  useEffect(() => {
    load();
  }, [load]);

  const balanceDue = order ? Number(order.balanceDue) : null;
  const fullyPaid = balanceDue !== null && balanceDue <= 0;
  // COMPLETED is set only after the stock has moved.
  const complete = order?.status === 'COMPLETED';

  function fill(value: string) {
    setAmount(value);
    setInputError(null);
  }

  async function record() {
    const trimmed = amount.trim();
    if (!AMOUNT_PATTERN.test(trimmed) || Number(trimmed) <= 0) {
      setInputError('Enter the amount the customer handed over, e.g. 1000 or 1000.50');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post(`/orders/${orderId}/payments`, {
        method: 'CASH',
        amountTendered: trimmed,
      });
      const change: string = res.data.change;
      setLastChange(change);
      setAmount('');
      Vibration.vibrate([0, 60]);
      await load();
    } catch (err) {
      showAlert('Payment not recorded', describeError(err));
    } finally {
      setSubmitting(false);
    }
  }

  if (loadError && !order) {
    return (
      <View style={styles.box}>
        <Text style={styles.errorText}>{loadError}</Text>
        <TouchableOpacity style={styles.secondaryBtn} onPress={load}>
          <Text style={styles.secondaryBtnText}>Try again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.box}>
        <ActivityIndicator color={colors.green} />
      </View>
    );
  }

  return (
    <View style={styles.box}>
      <Text style={styles.heading}>Payment</Text>

      <View style={styles.summaryRow}>
        <Text style={styles.label}>Order total</Text>
        <Text style={styles.value}>{formatKes(order.total)}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.label}>Paid so far</Text>
        <Text style={styles.value}>{formatKes(order.amountPaid)}</Text>
      </View>
      <View style={styles.balanceRow}>
        <Text style={styles.balanceLabel}>{fullyPaid ? 'Paid in full' : 'Balance due'}</Text>
        <Text style={[styles.balanceValue, fullyPaid && { color: colors.green }]}>
          {fullyPaid ? 'KES 0.00' : formatKes(order.balanceDue)}
        </Text>
      </View>

      {complete && (
        <View style={styles.completeBox}>
          <Text style={styles.completeText}>✓ Sale complete</Text>
        </View>
      )}

      {lastChange !== null && Number(lastChange) > 0 && (
        <View style={styles.changeBox}>
          <Text style={styles.changeLabel}>Change due to customer</Text>
          <Text style={styles.changeValue}>{formatKes(lastChange)}</Text>
        </View>
      )}

      {!fullyPaid && (
        <>
          <View style={styles.quickRow}>
            <TouchableOpacity style={styles.quickBtn} onPress={() => fill(order.balanceDue)} disabled={submitting}>
              <Text style={styles.quickBtnText}>Exact balance</Text>
            </TouchableOpacity>
            {QUICK_AMOUNTS.map((value) => (
              <TouchableOpacity key={value} style={styles.quickBtn} onPress={() => fill(String(value))} disabled={submitting}>
                <Text style={styles.quickBtnText}>{value.toLocaleString('en-KE')}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextInput
            style={[styles.input, { fontSize: fontSize.bodyLg }, !!inputError && styles.inputError]}
            value={amount}
            onChangeText={(v) => fill(v.replace(/,/g, ''))}
            placeholder="Amount received in cash (KES)"
            placeholderTextColor={colors.textDim}
            keyboardType="decimal-pad"
            editable={!submitting}
          />
          {!!inputError && <Text style={styles.errorText}>{inputError}</Text>}

          <TouchableOpacity
            style={[styles.recordBtn, submitting && styles.disabled]}
            onPress={record}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator color="#000" />
            ) : (
              <Text style={styles.recordBtnText}>Record cash</Text>
            )}
          </TouchableOpacity>
          <Text style={styles.hint}>
            Only what is still owed is applied. Any extra cash is shown as change.
          </Text>
        </>
      )}

      {fullyPaid && !complete && (
        <Text style={styles.hint}>Paid in full. An admin is checking this sale.</Text>
      )}
    </View>
  );
}

// Plain-language error for the employee taking payment. Server messages are shown as-is because
// they already say what went wrong and what to do next.
function describeError(err: unknown): string {
  const axiosErr = err as AxiosError<{ message?: string | string[] }>;
  if (!axiosErr.response) {
    return 'No connection to the server. The payment was not recorded. Check the connection and try again.';
  }
  const message = axiosErr.response.data?.message;
  if (Array.isArray(message)) return message.join('\n');
  return message ?? `The server could not record this payment (HTTP ${axiosErr.response.status}).`;
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.surfaceHigh,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  heading: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '800' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { color: colors.textMid, fontSize: fontSize.body },
  value: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  balanceLabel: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  balanceValue: { color: colors.amber, fontSize: fontSize.title - 2, fontWeight: '800' },
  changeBox: {
    backgroundColor: colors.greenDim,
    borderRadius: radii.md - 2,
    borderWidth: 1,
    borderColor: colors.greenBorder,
    padding: spacing.md,
    alignItems: 'center',
  },
  changeLabel: { color: colors.green, fontSize: fontSize.label, fontWeight: '700', textTransform: 'uppercase' },
  changeValue: { color: colors.green, fontSize: fontSize.heading, fontWeight: '800' },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  quickBtn: {
    backgroundColor: colors.surface,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  quickBtnText: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radii.md - 2,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  inputError: { borderColor: colors.red },
  errorText: { color: colors.amber, fontSize: fontSize.caption },
  recordBtn: { backgroundColor: colors.green, borderRadius: radii.md, paddingVertical: spacing.md, alignItems: 'center' },
  recordBtnText: { color: '#000', fontSize: fontSize.bodyLg, fontWeight: '800' },
  secondaryBtn: { alignSelf: 'flex-start', paddingVertical: spacing.xs },
  secondaryBtnText: { color: colors.green, fontSize: fontSize.body, fontWeight: '600' },
  disabled: { opacity: 0.7 },
  completeBox: {
    backgroundColor: colors.greenDim,
    borderWidth: 1,
    borderColor: colors.greenBorder,
    borderRadius: radii.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  completeText: { color: colors.green, fontSize: fontSize.bodyLg, fontWeight: '800' },
  hint: { color: colors.textDim, fontSize: fontSize.caption, fontStyle: 'italic' },
});
