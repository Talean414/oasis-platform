import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { AxiosError } from 'axios';
import type { RootStackParamList } from '../app';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { showAlert } from '../services/alert.service';
import {
  createExchange,
  fetchOrderById,
  OrderHistoryItem,
  ProductResult,
  ProductVariant,
  searchProducts,
} from '../services/employee.service';
import { useSettingsStore } from '../store/settings.store';
import { colors, fontSize, getAccent, radii, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Exchange'>;

interface ReplacementLine {
  variant: ProductVariant;
  productName: string;
  qty: number;
}

function allVariantsOf(product: ProductResult): ProductVariant[] {
  return product.sizeGroups.length > 0
    ? product.sizeGroups.flatMap((g) => g.variants)
    : product.variants;
}

function kes(value: number): string {
  return `KES ${value.toLocaleString('en-KE', { maximumFractionDigits: 2 })}`;
}

// Exchange flow (Step 8, owner decision D11 2026-11-20): exchange only —
// never a refund, not even for defects. The customer returns goods and takes
// replacements; no money changes hands either way.
export function ExchangeScreen({ navigation, route }: Props) {
  const accentTheme = useSettingsStore((s) => s.accentTheme);
  const accent = getAccent(accentTheme);
  const { orderId } = route.params;

  const [order, setOrder] = useState<OrderHistoryItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // orderItemId -> number of pairs being returned
  const [returnQty, setReturnQty] = useState<Record<string, number>>({});
  // variantId -> replacement line
  const [replacement, setReplacement] = useState<Record<string, ReplacementLine>>({});

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ProductResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<{ replacementOrderId: string; credit: string } | null>(null);

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    fetchOrderById(orderId)
      .then(setOrder)
      .catch((err: AxiosError<{ message?: string | string[] }>) => {
        const msg = err.response?.data?.message;
        setLoadError(
          Array.isArray(msg) ? msg.join('\n') : msg ?? 'Could not load this order.',
        );
      })
      .finally(() => setLoading(false));
  }, [orderId]);

  const isWholesale = order?.orderType === 'WHOLESALE';

  const credit = useMemo(() => {
    if (!order) return 0;
    return order.items.reduce((sum, item) => {
      const qty = returnQty[item.id] ?? 0;
      return sum + qty * Number(item.selectedPrice);
    }, 0);
  }, [order, returnQty]);

  const replacementValue = useMemo(
    () =>
      Object.values(replacement).reduce((sum, line) => {
        const unit = Number(
          isWholesale
            ? line.variant.wholesalePrice
            : line.variant.retailPrice ?? line.variant.wholesalePrice,
        );
        return sum + unit * line.qty;
      }, 0),
    [replacement, isWholesale],
  );

  const returnLineCount = Object.values(returnQty).filter((q) => q > 0).length;
  const replacementList = Object.values(replacement);
  const overCredit = replacementValue > credit + 0.005;
  const canConfirm = returnLineCount > 0 && replacementList.length > 0 && !overCredit && !submitting;

  function handleQueryChange(text: string) {
    setQuery(text);
    setResults([]);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    if (!text.trim()) return;
    debounceTimer.current = setTimeout(async () => {
      setSearching(true);
      try {
        setResults(await searchProducts(text));
      } finally {
        setSearching(false);
      }
    }, 350);
  }

  function bumpReplacement(variant: ProductVariant, productName: string, delta: number) {
    setReplacement((prev) => {
      const existing = prev[variant.id];
      const nextQty = (existing?.qty ?? 0) + delta;
      const next = { ...prev };
      if (nextQty <= 0) {
        delete next[variant.id];
      } else {
        next[variant.id] = { variant, productName, qty: nextQty };
      }
      return next;
    });
  }

  async function handleConfirm() {
    if (!order) return;
    const lines = order.items
      .map((item) => ({ orderItemId: item.id, quantity: returnQty[item.id] ?? 0 }))
      .filter((l) => l.quantity > 0);
    const items = replacementList.map((line) => ({ variantId: line.variant.id, quantity: line.qty }));
    setSubmitting(true);
    try {
      const result = await createExchange(order.id, {
        lines,
        items,
        reason: reason.trim() || undefined,
      });
      setDone({
        replacementOrderId: result.exchange.replacementOrderId,
        credit: result.exchange.credit,
      });
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string | string[] }>;
      const serverMessage = axiosErr.response?.data?.message;
      showAlert(
        'Exchange refused',
        Array.isArray(serverMessage)
          ? serverMessage.join('\n')
          : serverMessage ?? `The exchange could not be recorded (HTTP ${axiosErr.response?.status ?? '—'}). Nothing was changed.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <View style={styles.doneWrap}>
        <Card>
          <Text style={styles.doneTitle}>Exchange recorded</Text>
          <Text style={styles.doneBody}>
            The returned pairs are back on the shelf and the replacement order has been
            created and completed.
          </Text>
          <Text style={styles.doneLabel}>Replacement order</Text>
          <Text style={styles.doneId}>{done.replacementOrderId}</Text>
          <Text style={styles.doneLabel}>Exchange credit used</Text>
          <Text style={styles.doneId}>{kes(Number(done.credit))}</Text>
          <Button title="Back to order history" onPress={() => navigation.goBack()} />
        </Card>
      </View>
    );
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Text style={[styles.back, { color: accent.accent }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Exchange</Text>
      </View>

      {loading && <ActivityIndicator color={accent.accent} style={{ marginTop: spacing.xl }} />}
      {loadError && <Text style={styles.errorText}>{loadError}</Text>}

      {order && (
        <>
          <Card>
            <Text style={styles.sectionLabel}>Original sale</Text>
            <Text style={styles.orderMeta}>
              {order.orderType} · {new Date(order.createdAt).toLocaleString('en-KE', {
                day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
              })}
            </Text>
            <Text style={styles.orderTotal}>{kes(Number(order.total))}</Text>
          </Card>

          <Card>
            <Text style={styles.sectionLabel}>Customer brings back</Text>
            {order.items.map((item) => {
              const remaining = item.quantity - (item.exchangedQuantity ?? 0);
              const qty = returnQty[item.id] ?? 0;
              return (
                <View key={item.id} style={styles.lineRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.lineName}>
                      {item.productName}
                      {item.size ? ` · size ${item.size}` : ''}
                    </Text>
                    <Text style={styles.lineMeta}>
                      {item.quantity} × KES {Number(item.selectedPrice).toLocaleString()}
                      {remaining <= 0
                        ? ' · fully exchanged'
                        : ` · ${remaining} of ${item.quantity} exchangeable`}
                    </Text>
                  </View>
                  <View style={styles.stepper}>
                    <TouchableOpacity
                      onPress={() => setReturnQty((p) => ({ ...p, [item.id]: Math.max(0, qty - 1) }))}
                      style={styles.stepBtn}
                      disabled={remaining <= 0}
                    >
                      <Text style={styles.stepText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.stepValue}>{qty}</Text>
                    <TouchableOpacity
                      onPress={() => setReturnQty((p) => ({ ...p, [item.id]: Math.min(remaining, qty + 1) }))}
                      style={styles.stepBtn}
                      disabled={remaining <= 0 || qty >= remaining}
                    >
                      <Text style={styles.stepText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </Card>

          <Card>
            <Text style={styles.sectionLabel}>Customer takes</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search product or art number…"
              placeholderTextColor={colors.textDim}
              value={query}
              onChangeText={handleQueryChange}
              autoCorrect={false}
            />
            {searching && <ActivityIndicator color={accent.accent} style={{ marginVertical: spacing.sm }} />}
            {results.map((product) => (
              <View key={product.id} style={styles.productBlock}>
                <Text style={styles.productName}>{product.name}</Text>
                {allVariantsOf(product).map((variant) => {
                  const inLine = replacement[variant.id]?.qty ?? 0;
                  const unit = Number(
                    isWholesale ? variant.wholesalePrice : variant.retailPrice ?? variant.wholesalePrice,
                  );
                  return (
                    <View key={variant.id} style={styles.variantRow}>
                      <Text style={styles.variantSize}>{variant.size}</Text>
                      <Text style={styles.variantPrice}>{kes(unit)}</Text>
                      <View style={styles.stepper}>
                        <TouchableOpacity onPress={() => bumpReplacement(variant, product.name, -1)} style={styles.stepBtn}>
                          <Text style={styles.stepText}>−</Text>
                        </TouchableOpacity>
                        <Text style={styles.stepValue}>{inLine}</Text>
                        <TouchableOpacity onPress={() => bumpReplacement(variant, product.name, +1)} style={styles.stepBtn}>
                          <Text style={styles.stepText}>+</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
              </View>
            ))}
            {replacementList.length > 0 && (
              <View style={styles.pickedList}>
                {replacementList.map((line) => (
                  <View key={line.variant.id} style={styles.pickedRow}>
                    <Text style={styles.pickedText}>
                      {line.qty} × {line.productName}
                      {line.variant.size ? ` · size ${line.variant.size}` : ''}
                    </Text>
                    <TouchableOpacity onPress={() => bumpReplacement(line.variant, line.productName, -line.qty)}>
                      <Text style={styles.removeText}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </Card>

          <Card>
            <Text style={styles.sectionLabel}>Summary</Text>
            <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Exchange credit</Text><Text style={styles.summaryValue}>{kes(credit)}</Text></View>
            <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Replacement value</Text><Text style={styles.summaryValue}>{kes(replacementValue)}</Text></View>
            {credit - replacementValue > 0.005 && (
              <Text style={styles.forfeitNote}>
                {kes(credit - replacementValue)} of the exchange credit is not used — no change is given (exchange only, never a refund).
              </Text>
            )}
            {overCredit && (
              <Text style={styles.overNote}>
                Replacement value exceeds the exchange credit by {kes(replacementValue - credit)}. Anything above the credit must be a new sale.
              </Text>
            )}
            <TextInput
              style={styles.reasonInput}
              placeholder="Reason (optional) — e.g. size does not fit"
              placeholderTextColor={colors.textDim}
              value={reason}
              onChangeText={setReason}
              maxLength={280}
            />
            <Button
              title={submitting ? 'Recording…' : 'Confirm exchange'}
              onPress={handleConfirm}
              disabled={!canConfirm}
              loading={submitting}
            />
          </Card>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingTop: spacing.xl + 24, gap: spacing.md, paddingBottom: spacing.xl * 2 },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginBottom: spacing.sm },
  back: { fontSize: fontSize.bodyLg, fontWeight: '600' },
  title: { color: colors.text, fontSize: fontSize.heading, fontWeight: '700' },
  sectionLabel: {
    color: colors.textDim,
    fontSize: fontSize.label,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  errorText: { color: colors.red, fontSize: fontSize.body, textAlign: 'center', marginTop: spacing.lg },
  orderMeta: { color: colors.textMid, fontSize: fontSize.body, marginTop: 2 },
  orderTotal: { color: colors.text, fontSize: fontSize.title, fontWeight: '700', marginTop: spacing.xs },
  lineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  lineName: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
  lineMeta: { color: colors.textDim, fontSize: fontSize.caption, marginTop: 2 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  stepBtn: {
    width: 34,
    height: 34,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { color: colors.text, fontSize: fontSize.title, fontWeight: '700', lineHeight: 20 },
  stepValue: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700', minWidth: 20, textAlign: 'center' },
  searchInput: {
    color: colors.text,
    fontSize: fontSize.body,
    backgroundColor: colors.surfaceHigh,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginTop: spacing.xs,
  },
  productBlock: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm, marginTop: spacing.sm },
  productName: { color: colors.text, fontSize: fontSize.body, fontWeight: '700', marginBottom: spacing.xs },
  variantRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xs + 2 },
  variantSize: { color: colors.text, fontSize: fontSize.body, fontWeight: '600', width: 44 },
  variantPrice: { color: colors.textDim, fontSize: fontSize.caption, flex: 1 },
  pickedList: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm, marginTop: spacing.sm, gap: spacing.xs },
  pickedRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  pickedText: { color: colors.text, fontSize: fontSize.body, flex: 1 },
  removeText: { color: colors.red, fontSize: fontSize.caption, fontWeight: '700' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.xs },
  summaryLabel: { color: colors.textMid, fontSize: fontSize.body },
  summaryValue: { color: colors.text, fontSize: fontSize.body, fontWeight: '700' },
  forfeitNote: { color: colors.amber, fontSize: fontSize.caption, marginTop: spacing.xs },
  overNote: { color: colors.red, fontSize: fontSize.caption, marginTop: spacing.xs },
  reasonInput: {
    color: colors.text,
    fontSize: fontSize.body,
    backgroundColor: colors.surfaceHigh,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  doneWrap: { flex: 1, backgroundColor: colors.bg, justifyContent: 'center', padding: spacing.lg },
  doneTitle: { color: colors.green, fontSize: fontSize.heading, fontWeight: '700' },
  doneBody: { color: colors.textMid, fontSize: fontSize.body, marginTop: spacing.sm, marginBottom: spacing.md },
  doneLabel: {
    color: colors.textDim,
    fontSize: fontSize.label,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginTop: spacing.sm,
  },
  doneId: { color: colors.text, fontSize: fontSize.body, fontWeight: '700', marginTop: 2, marginBottom: spacing.sm },
});
