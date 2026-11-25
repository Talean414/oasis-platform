import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useFeaturesStore } from '../store/features.store';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { CartList } from '../components/CartList';
import { Input } from '../components/Input';
import { OrderReviewModal } from '../components/OrderReviewModal';
import { OrderSummary } from '../components/OrderSummary';
import { SearchPanel } from '../components/SearchPanel';
import { SizeQuantityGrid } from '../components/SizeQuantityGrid';
import { useNetwork } from '../hooks/useNetwork';
import { useSocket } from '../hooks/useSocket';
import { AxiosError } from 'axios';
import { api } from '../services/api';
import { showAlert, showToast } from '../services/alert.service';
import {
  BasketItem,
  getShelfLocationId,
  getShelfStock,
  ProductResult,
  ProductVariant,
  searchProducts,
  StockLevel,
  stockLevelFor,
  validateWholesaleBasket,
} from '../services/employee.service';
import {
  enqueueOrder,
  getPendingCount,
  startQueueListener,
} from '../services/order-queue.service';
import { OrderStatusPayload } from '../services/order-status.types';
import { useAuthStore } from '../store/auth.store';
import { useCartDraftStore } from '../store/cart-draft.store';
import { useSettingsStore } from '../store/settings.store';
import { colors, fontSize, getAccent, getFontSize, radii, spacing } from '../theme';
import { CartItem, Mode } from '../types/order';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../app';

// Set per-build via EXPO_PUBLIC_KIOSK_PIN so the PIN can be rotated without a
// code change. Any value still ships inside the JS bundle — treat it as a
// deterrent for shop-floor staff, not a cryptographic secret.
//
// FAIL CLOSED: a release build made without EXPO_PUBLIC_KIOSK_PIN ships with
// NO override PIN at all (the unlock is disabled) instead of silently falling
// back to a well-known default baked into old builds. The 1234 fallback is
// dev-only so a local dev-client session is not locked out.
const KIOSK_ADMIN_PIN = process.env.EXPO_PUBLIC_KIOSK_PIN ?? (__DEV__ ? '1234' : undefined);

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

// Prices live per size-group (on each variant) — fall back to the product's
// first real variant for a representative display price.
function representativeVariant(product: ProductResult): ProductVariant | null {
  return product.variants.find((v) => v.size !== 'DEFAULT') ?? product.variants[0] ?? null;
}

function displayWholesalePrice(product: ProductResult): number {
  const variant = representativeVariant(product);
  return variant ? Number(variant.wholesalePrice) : 0;
}

function allVariantsOf(product: ProductResult): ProductVariant[] {
  return product.sizeGroups.length > 0
    ? product.sizeGroups.flatMap((g) => g.variants)
    : product.variants;
}

interface OrderNotification {
  status: OrderStatusPayload['status'];
  reason?: string;
  total?: number;
  seenAt: string;
}

interface SentOrder {
  items: CartItem[];
  total: number;
  mode: Mode;
  sentAt: string;
  queued?: boolean;
  orderId?: string;
  vatAmount?: string;
}

type Props = NativeStackScreenProps<RootStackParamList, 'Calculator'>;

export function CalculatorScreen({ navigation }: Props) {
  const { branchId, employeeId, employeeName, kioskMode, clear } = useAuthStore();
  const { isOnline } = useNetwork();
  const accentTheme = useSettingsStore((s) => s.accentTheme);
  const fontScale = useSettingsStore((s) => s.fontScale);
  const accent = getAccent(accentTheme);
  const fs = getFontSize(fontScale);

  // Cart, mode, and notes are persisted (MMKV) so an app crash/kill never
  // silently loses an in-progress order — see cart-draft.store.ts.
  const { cart, mode, notes, setCart, setMode, setNotes, clearDraft } = useCartDraftStore();
  const wholesaleOn = useFeaturesStore((st) => st.isOn('sales.wholesale_mode'));

  // Search
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ProductResult[]>([]);
  const [searching, setSearching] = useState(false);

  // Staged product — quantities is a per-variant map so an employee can
  // enter several sizes at once instead of selecting one size, adding it,
  // and repeating per size.
  const [staged, setStaged] = useState<ProductResult | null>(null);
  const [quantities, setQuantities] = useState<Record<string, string>>({});
  // Advisory stock dots — refetched fresh each time a product is staged
  // (not polled) since real enforcement stays server-side at order time.
  const [stockByVariant, setStockByVariant] = useState<Record<string, StockLevel>>({});

  // Pairing validation state
  const [pairingErrors, setPairingErrors] = useState<string[]>([]);
  const [pairingWarnings, setPairingWarnings] = useState<string[]>([]);
  const [validatingPairing, setValidatingPairing] = useState(false);

  // Order notes
  const [showNotes, setShowNotes] = useState(false);

  // Cart
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editReason, setEditReason] = useState('');
  const [editQty, setEditQty] = useState('');

  // Submission
  const [submitting, setSubmitting] = useState(false);
  const [pendingCount, setPendingCount] = useState(getPendingCount());
  const [sentOrder, setSentOrder] = useState<SentOrder | null>(null);
  const [showReview, setShowReview] = useState(false);

  const [notification, setNotification] = useState<OrderNotification | null>(null);

  // Kiosk PIN
  const [showKioskPin, setShowKioskPin] = useState(false);
  const [kioskPin, setKioskPin] = useState('');
  const [pinError, setPinError] = useState(false);

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Socket ────────────────────────────────────────────────────────────────
  const handleOrderStatus = useCallback((payload: OrderStatusPayload) => {
    Vibration.vibrate(
      payload.status === 'APPROVED' || payload.status === 'COMPLETED'
        ? [0, 80]
        : [0, 80, 80, 80],
    );
    setNotification({
      status: payload.status,
      reason: payload.reason,
      total: payload.total,
      seenAt: new Date().toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' }),
    });
  }, []);
  useSocket(handleOrderStatus);

  // ── Feature flags ──────────────────────────────────────────────────────────
  useEffect(() => { useFeaturesStore.getState().refresh(); }, []);
  // If Wholesale is switched off while a wholesale cart exists, drop to Retail
  // and clear the draft so no wholesale prices stay under a retail label.
  useEffect(() => {
    if (!wholesaleOn && mode === 'WHOLESALE') {
      setMode('RETAIL'); resetForm(); clearDraft();
      setEditingId(null); setSentOrder(null);
      setPairingErrors([]); setPairingWarnings([]);
    }
  }, [wholesaleOn, mode]);

  // ── Queue listener ─────────────────────────────────────────────────────────
  useEffect(() => {
    startQueueListener((result) => {
      setPendingCount(getPendingCount());
      if (result.succeeded > 0) {
        showToast(`${result.succeeded} queued order${result.succeeded > 1 ? 's' : ''} sent to admin.`, 'success');
      }
      if (result.rejected.length > 0) {
        showAlert(
          'Queued order(s) could not be sent',
          result.rejected.map((r) => r.message).join('\n\n'),
        );
      }
    });
  }, []);

  // Refresh the queued-count badge whenever this screen regains focus — the
  // Queued Orders screen can resend/cancel entries while we're away.
  useEffect(() => {
    return navigation.addListener('focus', () => setPendingCount(getPendingCount()));
  }, [navigation]);

  // Restoring a non-empty draft on boot is silent otherwise — the employee
  // would just see a pre-filled cart with no explanation of why.
  useEffect(() => {
    if (cart.length > 0) {
      showToast(`Restored an in-progress order (${cart.length} item${cart.length > 1 ? 's' : ''})`, 'info');
    }
    // Intentionally runs once on mount only — this reports the state the
    // draft was restored in, not every subsequent cart change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Mode switch ────────────────────────────────────────────────────────────
  function handleModeSwitch(next: Mode) {
    if (cart.length > 0) {
      showAlert('Switch mode?', 'Changing mode will clear your current cart.', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Switch', style: 'destructive',
          onPress: () => {
            setMode(next); resetForm(); clearDraft();
            setEditingId(null); setSentOrder(null);
            setPairingErrors([]); setPairingWarnings([]);
          },
        },
      ]);
      return;
    }
    setMode(next);
    resetForm();
    setSentOrder(null);
    setNotes('');
    setPairingErrors([]);
    setPairingWarnings([]);
  }

  // ── Search ─────────────────────────────────────────────────────────────────
  const handleQueryChange = useCallback((text: string) => {
    setQuery(text);
    setStaged(null);
    setResults([]);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    if (!text.trim()) return;
    debounceTimer.current = setTimeout(async () => {
      setSearching(true);
      try {
        const products = await searchProducts(text);
        setResults(products);
      } finally {
        setSearching(false);
      }
    }, 350);
  }, []);

  // ── Select product ──────────────────────────────────────────────────────────
  function handleSelectProduct(product: ProductResult) {
    setResults([]);
    setQuery(product.name);
    setQuantities({});
    setStaged(product);
    setStockByVariant({});

    if (branchId) {
      getShelfStock(branchId).then((rows) => {
        const variantIds = allVariantsOf(product).map((v) => v.id);
        const map: Record<string, StockLevel> = {};
        for (const id of variantIds) map[id] = stockLevelFor(id, rows);
        setStockByVariant(map);
      });
    }
  }

  function handleChangeQuantity(variantId: string, value: string) {
    setQuantities((prev) => ({ ...prev, [variantId]: value }));
  }

  function getBatchEntries(): { variant: ProductVariant; qty: number }[] {
    if (!staged) return [];
    return allVariantsOf(staged)
      .map((v) => ({ variant: v, qty: parseInt(quantities[v.id] ?? '0', 10) || 0 }))
      .filter((e) => e.qty > 0);
  }

  function resetForm() {
    setQuery(''); setResults([]); setStaged(null);
    setQuantities({});
  }

  // ── Add batch to cart ────────────────────────────────────────────────────────
  // Commits every size with a quantity entered as its own cart line, in one
  // action, then clears the form so the next product can be searched right away.
  function handleAddBatchToCart() {
    if (!staged) return;
    const entries = getBatchEntries();
    if (entries.length === 0) {
      showAlert('Enter quantities', 'Enter a quantity for at least one size.');
      return;
    }
    // Retail is always the list price. A different price is a discount,
    // entered in the discount panel after the sale is sent.
    if (mode === 'RETAIL' && entries.some((e) => !(Number(e.variant.retailPrice) > 0))) {
      showAlert('No retail price', 'A size in this batch has no retail price set. Ask a branch admin to set it.');
      return;
    }

    Vibration.vibrate(40);
    const product = staged;

    setCart((prev) => {
      const next = [...prev];
      for (const { variant, qty } of entries) {
        const price = mode === 'WHOLESALE' ? Number(variant.wholesalePrice) : Number(variant.retailPrice);
        const existingIndex = next.findIndex(
          (c) => c.product.id === product.id && c.variant.id === variant.id,
        );
        if (existingIndex >= 0) {
          const newQty = next[existingIndex].quantity + qty;
          next[existingIndex] = { ...next[existingIndex], quantity: newQty, total: newQty * next[existingIndex].selectedPrice };
        } else {
          next.push({
            id: uid(),
            product,
            variant,
            wholesalePrice: Number(variant.wholesalePrice),
            retailPrice: Number(variant.retailPrice),
            selectedPrice: price,
            quantity: qty,
            total: qty * price,
          });
        }
      }
      return next;
    });

    resetForm();
  }

  // ── Edit ───────────────────────────────────────────────────────────────────
  function handleOpenEdit(item: CartItem) {
    setEditingId(item.id);
    setEditQty(String(item.quantity));
    setEditPrice(String(item.selectedPrice));
    setEditReason(item.overrideReason ?? '');
  }

  function handleSaveEdit(itemId: string) {
    const qty = parseInt(editQty, 10);
    if (!qty || qty < 1) { showAlert('Invalid quantity', 'Quantity must be at least 1.'); return; }
    Vibration.vibrate(40);
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        if (mode !== 'RETAIL') {
          return { ...item, quantity: qty, total: qty * item.selectedPrice };
        }
        // RETAIL negotiation (D1): validate against the 50%-of-listed floor
        // before touching the cart. The server re-validates on submit.
        const listed = item.retailPrice ?? 0;
        const floor = Math.ceil(listed * 0.5);
        const price = Number(editPrice);
        if (!Number.isFinite(price) || editPrice.trim() === '') {
          showAlert('Invalid price', 'Enter the negotiated price.');
          return item;
        }
        if (price > listed) {
          showAlert('Above listed price', `Cannot charge more than the listed price (KES ${listed.toLocaleString()}).`);
          return item;
        }
        if (price < floor) {
          showAlert(
            'Below the 50% floor',
            `KES ${price.toLocaleString()} is below the floor of KES ${floor.toLocaleString()}. ` +
              'Charge at least the floor, or use an admin-approved discount for anything below it.',
          );
          return item;
        }
        const reason = editReason.trim();
        return {
          ...item,
          quantity: qty,
          selectedPrice: price,
          overrideReason: price === listed ? null : reason || null,
          total: qty * price,
        };
      }),
    );
    setEditingId(null);
  }

  function handleCancelEdit() { setEditingId(null); setEditQty(''); setEditPrice(''); setEditReason(''); }
  function handleRemoveItem(id: string) {
    if (editingId === id) setEditingId(null);
    setCart((prev) => prev.filter((c) => c.id !== id));
    setPairingErrors([]);
    setPairingWarnings([]);
  }

  // ── Pairing validation (wholesale only) ───────────────────────────────────
  async function runPairingValidation(currentCart: CartItem[]): Promise<boolean> {
    if (mode !== 'WHOLESALE' || currentCart.length === 0) return true;

    const byProduct = new Map<string, { productId: string; items: CartItem[] }>();
    for (const item of currentCart) {
      if (!byProduct.has(item.product.id)) {
        byProduct.set(item.product.id, { productId: item.product.id, items: [] });
      }
      byProduct.get(item.product.id)!.items.push(item);
    }

    const productsNeedingValidation = [...byProduct.values()].filter(({ productId }) => {
      const product = currentCart.find((c) => c.product.id === productId)?.product;
      return product?.pairingRuleApplies;
    });

    if (productsNeedingValidation.length === 0) return true;

    setValidatingPairing(true);
    const allErrors: string[] = [];
    const allWarnings: string[] = [];

    try {
      const locationId = await getShelfLocationId(branchId!);
      if (!locationId) {
        setPairingWarnings(['Could not resolve shelf location — pairing check skipped.']);
        return true;
      }

      for (const { productId, items } of productsNeedingValidation) {
        const basket: BasketItem[] = items.map((item) => ({
          variantId: item.variant.id,
          quantity: item.quantity,
        }));

        const result = await validateWholesaleBasket(productId, locationId, basket);
        allErrors.push(...result.errors);
        allWarnings.push(...result.warnings);
      }
    } finally {
      setValidatingPairing(false);
    }

    setPairingErrors(allErrors);
    setPairingWarnings(allWarnings);
    return allErrors.length === 0;
  }

  // ── Submit ─────────────────────────────────────────────────────────────────
  // Validates, then opens the review modal — the actual network call happens
  // in handleConfirmSubmit, triggered by the modal's "Confirm & send" button.
  // Pairing warnings (previously a separate stacked Alert) now show inline
  // in the review modal instead, so there's one confirmation step, not two.
  async function handleOpenReview() {
    if (cart.length === 0) {
      showAlert('Empty cart', 'Add at least one item before sending.');
      return;
    }

    const pairingOk = await runPairingValidation(cart);
    if (!pairingOk) {
      showAlert(
        'Pairing rule violation',
        'This order does not satisfy the pairing rule. Review the errors below and adjust the order.',
      );
      return;
    }

    setShowReview(true);
  }

  async function handleConfirmSubmit() {
    const orderPayload = {
      branchId,
      employeeId,
      orderType: mode,
      notes: notes.trim() || undefined,
      items: cart.map((item) => ({
        variantId: item.variant.id,
        productId: item.product.id,
        variantSku: item.variant.sku,
        productSku: item.variant.sku,   // shim — order-service DTO compat
        productName: item.product.name,
        size: item.variant.size,
        quantity: item.quantity,
        wholesalePrice: item.wholesalePrice,
        retailPrice: item.retailPrice ?? undefined,
        selectedPrice: item.selectedPrice,
        overrideReason: item.overrideReason ?? undefined,
      })),
    };

    const grandTotal = cart.reduce((sum, i) => sum + i.total, 0);
    const sentAt = new Date().toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' });

    setSubmitting(true);
    try {
      if (!isOnline) {
        enqueueOrder(orderPayload);
        setPendingCount(getPendingCount());
        Vibration.vibrate([0, 60, 60, 60]);
        setSentOrder({ items: [...cart], total: grandTotal, mode, sentAt, queued: true });
        clearDraft(); resetForm(); setEditingId(null);
        setPairingErrors([]); setPairingWarnings([]);
        return;
      }

      const created = await api.post('/orders', orderPayload);
      Vibration.vibrate([0, 80]);
      setSentOrder({
        items: [...cart],
        total: grandTotal,
        mode,
        sentAt,
        queued: false,
        orderId: created.data?.id,
        vatAmount: created.data?.vatAmount,
      });
      clearDraft(); resetForm(); setEditingId(null);
      setPairingErrors([]); setPairingWarnings([]);
    } catch (err) {
      // Only queue for retry when the server was actually unreachable
      // (no response came back). A response — even an error one — means
      // the server rejected the order for a real reason, so surface it
      // instead of silently queuing something that will never succeed.
      const axiosErr = err as AxiosError<{ message?: string | string[] }>;
      if (!axiosErr.response) {
        enqueueOrder(orderPayload);
        setPendingCount(getPendingCount());
        Vibration.vibrate([0, 60, 60, 60]);
        setSentOrder({ items: [...cart], total: grandTotal, mode, sentAt, queued: true });
        clearDraft(); resetForm(); setEditingId(null);
        setPairingErrors([]); setPairingWarnings([]);
      } else {
        const serverMessage = axiosErr.response.data?.message;
        showAlert(
          'Order rejected',
          Array.isArray(serverMessage)
            ? serverMessage.join('\n')
            : serverMessage ??
                `The server rejected this order (HTTP ${axiosErr.response.status}) without a specific reason. ` +
                  'Review the cart and try again, or tell admin the status code above if it keeps happening.',
        );
      }
    } finally {
      setSubmitting(false);
      setShowReview(false);
    }
  }

  // ── Kiosk PIN ──────────────────────────────────────────────────────────────
  function handleKioskPinSubmit() {
    if (KIOSK_ADMIN_PIN === undefined) {
      // No PIN baked into this build — override disabled by design.
      setPinError(true);
      Vibration.vibrate([0, 80, 80, 80]);
      return;
    }
    if (kioskPin === KIOSK_ADMIN_PIN) {
      useAuthStore.getState().setKioskMode('NORMAL');
      setShowKioskPin(false); setKioskPin(''); setPinError(false);
    } else {
      setPinError(true);
      Vibration.vibrate([0, 80, 80, 80]);
      setKioskPin('');
    }
  }

  function handleLogout() {
    showAlert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: clear },
    ]);
  }

  // ── Derived ────────────────────────────────────────────────────────────────
  const batchEntries = getBatchEntries();
  const batchPairs = batchEntries.reduce((sum, e) => sum + e.qty, 0);
  const batchTotal = staged
    ? batchEntries.reduce((sum, e) => {
        const price = mode === 'WHOLESALE' ? Number(e.variant.wholesalePrice) : Number(e.variant.retailPrice) || 0;
        return sum + e.qty * price;
      }, 0)
    : 0;
  const cartTotal = cart.reduce((sum, i) => sum + i.total, 0);

  const notifConfig = notification
    ? {
        APPROVED: { color: colors.green, bg: colors.greenDim, border: colors.greenBorder, icon: '✓', label: 'Order approved' },
        COMPLETED: { color: colors.green, bg: colors.greenDim, border: colors.greenBorder, icon: '✓', label: 'Sale complete' },
        REJECTED: { color: colors.red, bg: colors.redDim, border: colors.redBorder, icon: '✗', label: 'Order declined' },
        CANCELLED: { color: colors.red, bg: colors.redDim, border: colors.redBorder, icon: '✗', label: 'Order cancelled' },
        ON_HOLD: { color: colors.amber, bg: colors.amberDim, border: colors.amberBorder, icon: '⏸', label: 'Order on hold' },
      }[notification.status]
    : null;

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.brand, { color: accent.accent }]}>Oasis Staff</Text>
          <Text style={styles.employeeName}>{employeeName ?? 'Staff'}</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.netDot}>
            <View style={[styles.netDotInner, { backgroundColor: isOnline ? colors.green : colors.red }]} />
            <Text style={[styles.netLabel, { color: isOnline ? colors.green : colors.red }]}>
              {isOnline ? 'Live' : 'Offline'}
            </Text>
          </View>
          {pendingCount > 0 && (
            <TouchableOpacity onPress={() => navigation.navigate('QueuedOrders')}>
              <Badge label={`${pendingCount} queued`} tone="amber" />
            </TouchableOpacity>
          )}
          {wholesaleOn && (
          <View style={styles.modeToggle}>
            {(['WHOLESALE', 'RETAIL'] as Mode[]).map((m) => (
              <TouchableOpacity
                key={m}
                style={[styles.modeBtn, mode === m && { backgroundColor: accent.accent }]}
                onPress={() => handleModeSwitch(m)}
              >
                <Text style={[styles.modeBtnText, mode === m && styles.modeBtnTextActive]}>
                  {m === 'WHOLESALE' ? 'Wholesale' : 'Retail'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          )}
          <TouchableOpacity style={styles.gearBtn} onPress={() => navigation.navigate('Settings')}>
            <Text style={styles.gearText}>⚙</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Out</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Kiosk banner */}
      {kioskMode === 'KIOSK' && (
        <TouchableOpacity style={styles.kioskBanner} onPress={() => setShowKioskPin(true)}>
          <Text style={styles.kioskBannerText}>🔒 Kiosk mode active · tap to unlock</Text>
        </TouchableOpacity>
      )}

      {/* Order status notification */}
      {notification && notifConfig && (
        <View style={[styles.notifBanner, { backgroundColor: notifConfig.bg, borderColor: notifConfig.border }]}>
          <Text style={[styles.notifIcon, { color: notifConfig.color }]}>{notifConfig.icon}</Text>
          <View style={styles.notifBody}>
            <Text style={[styles.notifTitle, { color: notifConfig.color }]}>{notifConfig.label}</Text>
            {notification.reason ? <Text style={styles.notifReason}>{notification.reason}</Text> : null}
            <Text style={styles.notifTime}>{notification.seenAt}</Text>
          </View>
          <Pressable onPress={() => setNotification(null)} hitSlop={10}>
            <Text style={styles.notifDismiss}>✕</Text>
          </Pressable>
        </View>
      )}

      {/* Offline banner */}
      {!isOnline && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineBannerText}>
            No connection — orders will be queued and sent automatically
          </Text>
        </View>
      )}

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">

        <SearchPanel
          query={query}
          onQueryChange={handleQueryChange}
          searching={searching}
          results={results}
          onSelectProduct={handleSelectProduct}
        />

        {/* Staged product — enter quantities for as many sizes as needed, then add them all at once */}
        {staged && (
          <Card>
            <View style={styles.stagedHeader}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.stagedName, { fontSize: fs.title }]}>{staged.name}</Text>
                <Text style={[styles.stagedSku, { fontSize: fs.label }]}>Enter quantities for each size you need</Text>
              </View>
              <Pressable onPress={resetForm} hitSlop={8}>
                <Text style={styles.clearStagedText}>✕</Text>
              </Pressable>
            </View>

            <SizeQuantityGrid
              product={staged}
              quantities={quantities}
              onChangeQuantity={handleChangeQuantity}
              stockByVariant={stockByVariant}
            />

            <View style={styles.stagedPriceRow}>
              <Text style={[styles.stagedPriceLabel, { fontSize: fs.body }]}>Wholesale</Text>
              <Text style={[styles.stagedPriceValue, { fontSize: fs.bodyLg + 1 }]}>
                {displayWholesalePrice(staged) > 0
                  ? `KES ${displayWholesalePrice(staged).toLocaleString()}/pair`
                  : 'No price set'}
              </Text>
            </View>

            {mode === 'WHOLESALE' && staged.pairingRuleApplies && (
              <Text style={styles.pairingHint}>
                Enter mirror sizes together (e.g. 36 &amp; 41) to satisfy the pairing rule.
              </Text>
            )}

            {batchPairs > 0 && (
              <View style={styles.previewRow}>
                <Text style={styles.previewLabel}>
                  {batchPairs} {batchPairs === 1 ? 'pair' : 'pairs'} across {batchEntries.length} {batchEntries.length === 1 ? 'size' : 'sizes'}
                </Text>
                <Text style={styles.previewValue}>KES {batchTotal.toLocaleString()}</Text>
              </View>
            )}

            <Button
              title="+ Add to order"
              onPress={handleAddBatchToCart}
              disabled={batchPairs === 0}
            />
          </Card>
        )}

        {/* Cart */}
        {cart.length > 0 && (
          <CartList
            cart={cart}
            mode={mode}
            pairingErrors={pairingErrors}
            pairingWarnings={pairingWarnings}
            editingId={editingId}
            editQty={editQty}
            editPrice={editPrice}
            editReason={editReason}
            onOpenEdit={handleOpenEdit}
            onCancelEdit={handleCancelEdit}
            onSaveEdit={handleSaveEdit}
            onRemoveItem={handleRemoveItem}
            onEditQtyChange={setEditQty}
            onEditPriceChange={setEditPrice}
            onEditReasonChange={setEditReason}
          />
        )}

        <OrderSummary
          notes={notes}
          showNotes={showNotes}
          onToggleNotes={() => setShowNotes((v) => !v)}
          onNotesChange={setNotes}
          cartTotal={cartTotal}
          cartCount={cart.length}
          isOnline={isOnline}
          submitting={submitting}
          validatingPairing={validatingPairing}
          onSubmit={handleOpenReview}
          sentOrder={sentOrder}
          onNewOrder={() => setSentOrder(null)}
        />
      </ScrollView>

      <OrderReviewModal
        visible={showReview}
        cart={cart}
        mode={mode}
        notes={notes}
        pairingWarnings={pairingWarnings}
        submitting={submitting}
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowReview(false)}
      />

      {/* Kiosk PIN modal */}
      <Modal visible={showKioskPin} transparent animationType="fade" onRequestClose={() => setShowKioskPin(false)}>
        <View style={styles.pinOverlay}>
          <Card>
            <Text style={styles.pinTitle}>Admin unlock</Text>
            <Text style={styles.pinSubtitle}>
              {KIOSK_ADMIN_PIN === undefined
                ? 'Kiosk override is not configured in this build. Rebuild with EXPO_PUBLIC_KIOSK_PIN set to enable it.'
                : 'Enter admin PIN to exit kiosk mode'}
            </Text>
            {KIOSK_ADMIN_PIN !== undefined && (
              <Input
                style={StyleSheet.flatten([styles.pinInput, pinError && styles.pinInputError])}
                placeholder="PIN"
                secureTextEntry
                keyboardType="number-pad"
                value={kioskPin}
                onChangeText={(t) => { setKioskPin(t); setPinError(false); }}
                maxLength={8}
                autoFocus
              />
            )}
            {KIOSK_ADMIN_PIN !== undefined && pinError && <Text style={styles.pinError}>Incorrect PIN. Try again.</Text>}
            <View style={styles.pinActions}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={() => { setShowKioskPin(false); setKioskPin(''); setPinError(false); }}
                style={{ flex: 1 }}
              />
              {KIOSK_ADMIN_PIN !== undefined && (
                <Button
                  title="Unlock"
                  onPress={handleKioskPinSubmit}
                  style={{ flex: 1 }}
                />
              )}
            </View>
          </Card>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.lg + 2, paddingTop: Platform.OS === 'android' ? 48 : 56,
    paddingBottom: spacing.md + 2, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: colors.surface,
  },
  brand: { color: colors.accent, fontSize: fontSize.label, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 2 },
  employeeName: { color: colors.text, fontSize: fontSize.bodyLg + 1, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  netDot: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  netDotInner: { width: 7, height: 7, borderRadius: 4 },
  netLabel: { fontSize: fontSize.caption - 2, fontWeight: '700' },
  modeToggle: { flexDirection: 'row', backgroundColor: colors.bg, borderRadius: radii.sm, padding: 3, borderWidth: 1, borderColor: colors.border },
  modeBtn: { paddingHorizontal: spacing.sm + 2, paddingVertical: 5, borderRadius: radii.sm - 2 },
  modeBtnText: { color: colors.textDim, fontSize: fontSize.caption - 1, fontWeight: '700' },
  modeBtnTextActive: { color: colors.white },
  logoutBtn: { backgroundColor: colors.surfaceHigh, paddingHorizontal: spacing.sm + 2, paddingVertical: 6, borderRadius: radii.sm - 1, borderWidth: 1, borderColor: colors.border },
  logoutText: { color: colors.red, fontSize: fontSize.caption, fontWeight: '700' },
  gearBtn: { backgroundColor: colors.surfaceHigh, width: 30, height: 30, borderRadius: radii.sm - 1, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  gearText: { color: colors.textMid, fontSize: fontSize.bodyLg },
  kioskBanner: { backgroundColor: colors.amberDim, borderBottomWidth: 1, borderBottomColor: colors.amberBorder, paddingVertical: 9, alignItems: 'center' },
  kioskBannerText: { color: colors.amber, fontSize: fontSize.caption, fontWeight: '700' },
  notifBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderBottomWidth: 1, gap: spacing.md - 2 },
  notifIcon: { fontSize: 18, fontWeight: '800', minWidth: 22, textAlign: 'center' },
  notifBody: { flex: 1 },
  notifTitle: { fontSize: fontSize.body, fontWeight: '700' },
  notifReason: { color: colors.textMid, fontSize: fontSize.caption, marginTop: 1 },
  notifTime: { color: colors.textDim, fontSize: fontSize.label, marginTop: 2 },
  notifDismiss: { color: colors.textDim, fontSize: 16, paddingHorizontal: 4 },
  offlineBanner: { backgroundColor: colors.amberDim, borderBottomWidth: 1, borderBottomColor: colors.amberBorder, paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
  offlineBannerText: { color: colors.amber, fontSize: fontSize.caption, fontWeight: '600' },
  scroll: { flex: 1 },
  scrollContent: { padding: spacing.lg, gap: spacing.lg, paddingBottom: 48 },
  stagedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  stagedName: { color: colors.text, fontSize: fontSize.title, fontWeight: '700' },
  stagedSku: { color: colors.textMid, fontSize: fontSize.label, marginTop: 2 },
  clearStagedText: { color: colors.textDim, fontSize: 16, padding: 4 },
  stagedPriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: spacing.md - 2, borderTopWidth: 1, borderTopColor: colors.borderLight, borderBottomWidth: 1, borderBottomColor: colors.borderLight },
  stagedPriceLabel: { color: colors.textMid, fontSize: fontSize.body },
  stagedPriceValue: { color: colors.text, fontSize: fontSize.bodyLg + 1, fontWeight: '600' },
  pairingHint: { color: colors.textMid, fontSize: fontSize.caption, fontStyle: 'italic' },
  previewRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.accentDim, borderRadius: radii.sm, borderWidth: 1, borderColor: colors.accentBorder, paddingHorizontal: spacing.md, paddingVertical: spacing.sm + 2 },
  previewLabel: { color: colors.accent, fontSize: fontSize.body, fontWeight: '600' },
  previewValue: { color: colors.text, fontSize: fontSize.bodyLg, fontWeight: '700' },
  pinOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', padding: spacing.xl },
  pinTitle: { color: colors.text, fontSize: fontSize.heading - 2, fontWeight: '700', marginBottom: 4 },
  pinSubtitle: { color: colors.textMid, fontSize: fontSize.bodyLg - 1, marginBottom: spacing.md },
  pinInput: { textAlign: 'center', fontSize: fontSize.heading, letterSpacing: 8 },
  pinInputError: { borderColor: colors.red },
  pinError: { color: colors.red, fontSize: fontSize.body, textAlign: 'center' },
  pinActions: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm },
});
