import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, Vibration, View } from 'react-native';
import { AxiosError } from 'axios';
import { api } from '../services/api';
import { showAlert } from '../services/alert.service';
import { useFeaturesStore } from '../store/features.store';
import { colors, fontSize, radii, spacing } from '../theme';

// M-Pesa STK push on a sent order (S10, D9: Paybill). The customer gets the
// prompt on their phone, enters their PIN, and the server completes the sale
// when Daraja's verified callback lands. This panel never marks anything
// paid itself — it watches the order until the money shows up.

interface OrderPaymentState {
  total: string;
  amountPaid: string;
  balanceDue: string;
  status: string;
  mpesaStkStatus?: string | null;
  mpesaStkResultDesc?: string | null;
}

interface Props {
  orderId: string;
}

type Phase = 'idle' | 'sending' | 'waiting' | 'failed';

const POLL_MS = 3000;
const GIVE_UP_AFTER_MS = 120_000; // keep polling for 2 minutes, then hand over to "check again"

function formatKes(value: string | number): string {
  const n = typeof value === 'number' ? value : Number(value);
  return `KES ${n.toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function MpesaTenderPanel({ orderId }: Props) {
  const mpesaOn = useFeaturesStore((s) => s.isOn('payments.mpesa_stk'));
  const [order, setOrder] = useState<OrderPaymentState | null>(null);
  const [phone, setPhone] = useState('');
  const [phase, setPhase] = useState<Phase>('idle');
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const waitingSince = useRef<number | null>(null);

  const load = useCallback(async (): Promise<OrderPaymentState | null> => {
    try {
      const res = await api.get(`/orders/${orderId}`);
      setOrder(res.data);
      return res.data as OrderPaymentState;
    } catch {
      return null;
    }
  }, [orderId]);

  useEffect(() => {
    if (mpesaOn) load();
  }, [load, mpesaOn]);

  // While a prompt is in flight, poll until the money lands or the request
  // resolves. Daraja retries its callback, and the server verifies it, so
  // there is no "confirm" button — only watching and patience.
  useEffect(() => {
    if (phase !== 'waiting') return undefined;
    const interval = setInterval(async () => {
      const current = await load();
      if (!current) return; // transient network wobble — keep polling
      const status = current.mpesaStkStatus;
      const paid = Number(current.balanceDue) <= 0;
      if (paid || current.status === 'COMPLETED') {
        Vibration.vibrate([0, 80, 60, 80]);
        setPhase('idle');
        setNotice('✓ M-Pesa payment received');
        setPhone('');
        return;
      }
      if (status === 'FAILED' || status === 'CANCELLED') {
        setPhase('failed');
        setNotice(
          status === 'CANCELLED'
            ? 'The customer cancelled the prompt. You can send a new one.'
            : `The payment did not go through${current.mpesaStkResultDesc ? `: ${current.mpesaStkResultDesc}` : ''}. You can send a new prompt.`,
        );
        return;
      }
      if (waitingSince.current && Date.now() - waitingSince.current > GIVE_UP_AFTER_MS) {
        setNotice('Still waiting for M-Pesa. Ask the customer to check their phone, or tap "Check again".');
      }
    }, POLL_MS);
    return () => clearInterval(interval);
  }, [phase, load]);

  if (!mpesaOn) return null;

  const balanceDue = order ? Number(order.balanceDue) : null;
  const fullyPaid = balanceDue !== null && balanceDue <= 0;
  const complete = order?.status === 'COMPLETED';

  async function send() {
    const trimmed = phone.trim();
    if (trimmed.length < 9) {
      showAlert('Enter the customer’s phone number', 'For example 0712 345 678 — the prompt goes to that phone.');
      return;
    }
    setPhase('sending');
    setNotice(null);
    try {
      const res = await api.post(`/orders/${orderId}/payments/mpesa`, { phone: trimmed });
      setSentTo(trimmed);
      waitingSince.current = Date.now();
      setNotice(`Prompt sent to ${trimmed} for ${formatKes(res.data?.amountKes ?? 0)}. Ask the customer to enter their M-Pesa PIN.`);
      setPhase('waiting');
    } catch (err) {
      setPhase('idle');
      showAlert('M-Pesa prompt not sent', describeError(err));
    }
  }

  if (fullyPaid || complete) {
    return notice ? (
      <View style={styles.box}>
        <Text style={styles.successText}>{notice}</Text>
      </View>
    ) : null;
  }

  return (
    <View style={styles.box}>
      <Text style={styles.heading}>Or pay with M-Pesa</Text>
      <TextInput
        style={[styles.input, { fontSize: fontSize.bodyLg }]}
        value={phone}
        onChangeText={(v) => setPhone(v.replace(/[^\d+\s]/g, ''))}
        placeholder="Customer’s phone, e.g. 0712 345 678"
        placeholderTextColor={colors.textDim}
        keyboardType="phone-pad"
        editable={phase !== 'sending' && phase !== 'waiting'}
      />
      {!!notice && (
        <Text style={phase === 'failed' ? styles.errorText : styles.waitText}>{notice}</Text>
      )}

      {phase === 'waiting' ? (
        <TouchableOpacity style={styles.secondaryBtn} onPress={() => load()} accessibilityRole="button">
          <Text style={styles.secondaryBtnText}>Check again</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={[styles.mpesaBtn, phase === 'sending' && styles.disabled]}
          onPress={send}
          disabled={phase === 'sending'}
          accessibilityRole="button"
        >
          {phase === 'sending' ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={styles.mpesaBtnText}>Send M-Pesa prompt · {balanceDue !== null ? formatKes(balanceDue) : ''}</Text>
          )}
        </TouchableOpacity>
      )}
      <Text style={styles.hint}>
        The prompt goes straight to the customer’s phone. The sale completes itself once the PIN is entered.
      </Text>
    </View>
  );
}

function describeError(err: unknown): string {
  const axiosErr = err as AxiosError<{ message?: string | string[] }>;
  if (!axiosErr.response) {
    return 'No connection to the server. No prompt was sent. Check the connection and try again.';
  }
  const message = axiosErr.response.data?.message;
  if (Array.isArray(message)) return message.join('\n');
  return message ?? `The server could not send the prompt (HTTP ${axiosErr.response.status}).`;
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.surfaceHigh,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.greenBorder,
    padding: spacing.md,
    gap: spacing.sm,
  },
  heading: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '800' },
  input: {
    backgroundColor: colors.surface,
    borderRadius: radii.md - 2,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  mpesaBtn: { backgroundColor: colors.green, borderRadius: radii.md, paddingVertical: spacing.md, alignItems: 'center' },
  mpesaBtnText: { color: '#000', fontSize: fontSize.bodyLg, fontWeight: '800' },
  disabled: { opacity: 0.7 },
  waitText: { color: colors.amber, fontSize: fontSize.body },
  errorText: { color: colors.red, fontSize: fontSize.body },
  successText: { color: colors.green, fontSize: fontSize.bodyLg, fontWeight: '800', textAlign: 'center' },
  hint: { color: colors.textDim, fontSize: fontSize.caption, fontStyle: 'italic' },
  secondaryBtn: { alignSelf: 'flex-start', paddingVertical: spacing.xs },
  secondaryBtnText: { color: colors.green, fontSize: fontSize.body, fontWeight: '600' },
});
