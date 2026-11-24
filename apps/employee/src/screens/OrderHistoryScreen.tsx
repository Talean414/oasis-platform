import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../app';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { fetchMyOrders, OrderHistoryItem, summarizeOrders } from '../services/employee.service';
import { useFeaturesStore } from '../store/features.store';
import { useSettingsStore } from '../store/settings.store';
import { colors, fontSize, getAccent, radii, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderHistory'>;

type StatusFilter = 'ALL' | OrderHistoryItem['status'];

const STATUS_FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'ALL', label: 'All' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'COMPLETED', label: 'Complete' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'ON_HOLD', label: 'On hold' },
  { value: 'CANCELLED', label: 'Cancelled' },
];

const statusTone: Record<OrderHistoryItem['status'], { bg: string; border: string; text: string }> = {
  PENDING: { bg: colors.amberDim, border: colors.amberBorder, text: colors.amber },
  APPROVED: { bg: colors.greenDim, border: colors.greenBorder, text: colors.green },
  COMPLETED: { bg: colors.greenDim, border: colors.greenBorder, text: colors.green },
  REJECTED: { bg: colors.redDim, border: colors.redBorder, text: colors.red },
  CANCELLED: { bg: colors.redDim, border: colors.redBorder, text: colors.red },
  ON_HOLD: { bg: colors.amberDim, border: colors.amberBorder, text: colors.amber },
};

function startOfTodayISO(): string {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

const PAGE_SIZE = 30;

export function OrderHistoryScreen({ navigation }: Props) {
  const accentTheme = useSettingsStore((s) => s.accentTheme);
  const accent = getAccent(accentTheme);
  // The exchange endpoint is behind pos.returns, so the button must be too —
  // otherwise the app offers an action the gateway answers with a 404.
  const returnsOn = useFeaturesStore((st) => st.isOn('pos.returns'));

  const [orders, setOrders] = useState<OrderHistoryItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // The summary card always reflects today's orders regardless of the list's
  // own search/status filter, so switching those never hides the running total.
  const [todaySummary, setTodaySummary] = useState<ReturnType<typeof summarizeOrders> | null>(null);

  async function load(offset: number) {
    const result = await fetchMyOrders({
      status: statusFilter === 'ALL' ? undefined : statusFilter,
      limit: PAGE_SIZE,
      offset,
    });
    return result;
  }

  useEffect(() => {
    setLoading(true);
    load(0)
      .then((result) => {
        setOrders(result.orders);
        setTotal(result.total);
      })
      .finally(() => setLoading(false));
  }, [statusFilter]);

  useEffect(() => {
    fetchMyOrders({ since: startOfTodayISO(), limit: 200 }).then((result) => {
      setTodaySummary(summarizeOrders(result.orders));
    });
  }, []);

  async function handleLoadMore() {
    setLoadingMore(true);
    try {
      const result = await load(orders.length);
      setOrders((prev) => [...prev, ...result.orders]);
    } finally {
      setLoadingMore(false);
    }
  }

  const filtered = search.trim()
    ? orders.filter((o) => {
        const q = search.trim().toLowerCase();
        return (
          o.id.toLowerCase().includes(q) ||
          o.items.some((i) => i.productName.toLowerCase().includes(q))
        );
      })
    : orders;

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={10}>
          <Text style={[styles.back, { color: accent.accent }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Order history</Text>
      </View>

      {todaySummary && (
        <Card>
          <Text style={styles.sectionLabel}>Today</Text>
          <View style={styles.summaryRow}>
            <View>
              <Text style={styles.summaryValue}>{todaySummary.count}</Text>
              <Text style={styles.summaryLabel}>Orders</Text>
            </View>
            <View>
              <Text style={styles.summaryValue}>KES {todaySummary.totalKes.toLocaleString()}</Text>
              <Text style={styles.summaryLabel}>Total</Text>
            </View>
            <View>
              <Text style={styles.summaryValue}>KES {todaySummary.wholesaleTotal.toLocaleString()}</Text>
              <Text style={styles.summaryLabel}>Wholesale</Text>
            </View>
            <View>
              <Text style={styles.summaryValue}>KES {todaySummary.retailTotal.toLocaleString()}</Text>
              <Text style={styles.summaryLabel}>Retail</Text>
            </View>
          </View>
        </Card>
      )}

      <Input
        placeholder="Search by product or order id"
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.filterRow}>
        {STATUS_FILTERS.map((f) => {
          const active = statusFilter === f.value;
          return (
            <TouchableOpacity
              key={f.value}
              style={[styles.filterChip, active && { backgroundColor: accent.accentDim, borderColor: accent.accentBorder }]}
              onPress={() => setStatusFilter(f.value)}
            >
              <Text style={[styles.filterChipText, active && { color: accent.accent }]}>{f.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {loading ? (
        <ActivityIndicator color={accent.accent} style={{ marginTop: spacing.xl }} />
      ) : filtered.length === 0 ? (
        <Text style={styles.empty}>No orders found.</Text>
      ) : (
        filtered.map((order) => {
          const isExpanded = expandedId === order.id;
          const tone = statusTone[order.status];
          return (
            <Card key={order.id}>
              <TouchableOpacity
                style={styles.orderHeader}
                onPress={() => setExpandedId(isExpanded ? null : order.id)}
              >
                <View style={{ flex: 1 }}>
                  <View style={styles.orderTopRow}>
                    <View style={[styles.statusBadge, { backgroundColor: tone.bg, borderColor: tone.border }]}>
                      <Text style={[styles.statusBadgeText, { color: tone.text }]}>{order.status}</Text>
                    </View>
                    <Text style={styles.orderMeta}>{order.orderType}</Text>
                  </View>
                  <Text style={styles.orderDate}>
                    {new Date(order.createdAt).toLocaleString('en-KE', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                </View>
                <Text style={styles.orderTotal}>KES {Number(order.total).toLocaleString()}</Text>
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.itemList}>
                  {order.items.map((item) => (
                    <View key={item.id} style={styles.itemRow}>
                      <Text style={styles.itemName}>
                        {item.productName}
                        {item.size ? ` · size ${item.size}` : ''}
                      </Text>
                      <Text style={styles.itemMeta}>
                        {item.quantity} × KES {Number(item.selectedPrice).toLocaleString()}
                      </Text>
                    </View>
                  ))}
                  {!!order.notes && <Text style={styles.orderNotes}>Note: {order.notes}</Text>}
                  {(order.status === 'COMPLETED' || order.status === 'APPROVED') &&
                    returnsOn &&
                    order.items.some((item) => item.quantity - (item.exchangedQuantity ?? 0) > 0) && (
                      <TouchableOpacity
                        style={styles.exchangeBtn}
                        onPress={() => navigation.navigate('Exchange', { orderId: order.id })}
                      >
                        <Text style={[styles.exchangeBtnText, { color: accent.accent }]}>Exchange…</Text>
                      </TouchableOpacity>
                    )}
                </View>
              )}
            </Card>
          );
        })
      )}

      {!loading && orders.length < total && (
        <TouchableOpacity style={styles.loadMoreBtn} onPress={handleLoadMore} disabled={loadingMore}>
          <Text style={[styles.loadMoreText, { color: accent.accent }]}>
            {loadingMore ? 'Loading…' : 'Load more'}
          </Text>
        </TouchableOpacity>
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
  sectionLabel: {
    color: colors.textDim,
    fontSize: fontSize.label,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs },
  summaryValue: { color: colors.text, fontSize: fontSize.title, fontWeight: '700' },
  summaryLabel: { color: colors.textDim, fontSize: fontSize.caption, marginTop: 2 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  filterChip: {
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceHigh,
  },
  filterChipText: { color: colors.textMid, fontSize: fontSize.caption, fontWeight: '600' },
  empty: { color: colors.textMid, fontSize: fontSize.bodyLg, textAlign: 'center', marginTop: spacing.xl },
  orderHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  orderTopRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  statusBadge: { borderRadius: radii.sm - 2, paddingHorizontal: spacing.sm - 1, paddingVertical: 3, borderWidth: 1 },
  statusBadgeText: { fontSize: fontSize.caption - 1, fontWeight: '700' },
  orderMeta: { color: colors.textDim, fontSize: fontSize.caption, fontWeight: '700' },
  orderDate: { color: colors.textMid, fontSize: fontSize.body, marginTop: 4 },
  orderTotal: { color: colors.text, fontSize: fontSize.title, fontWeight: '700' },
  itemList: { marginTop: spacing.md, gap: spacing.sm, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.md },
  itemRow: { gap: 2 },
  itemName: { color: colors.text, fontSize: fontSize.body, fontWeight: '600' },
  itemMeta: { color: colors.textDim, fontSize: fontSize.caption },
  orderNotes: { color: colors.textMid, fontSize: fontSize.caption, fontStyle: 'italic', marginTop: spacing.xs },
  exchangeBtn: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceHigh,
  },
  exchangeBtnText: { fontSize: fontSize.body, fontWeight: '700' },
  loadMoreBtn: { alignItems: 'center', paddingVertical: spacing.md },
  loadMoreText: { fontSize: fontSize.bodyLg, fontWeight: '700' },
});
