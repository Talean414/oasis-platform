import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  Vibration,
  View,
} from 'react-native';
import { useNetwork } from '../hooks/useNetwork';
import { useSocket } from '../hooks/useSocket';
import { api } from '../services/api';
import {
  BasketItem,
  getProductPrices,
  getRecommendedPrice,
  getShelfLocationId,
  ProductResult,
  ProductVariant,
  searchProducts,
  validateWholesaleBasket,
} from '../services/employee.service';
import {
  enqueueOrder,
  getPendingCount,
  startQueueListener,
} from '../services/order-queue.service';
import { OrderStatusPayload } from '../services/order-status.types';
import { useAuthStore } from '../store/auth.store';

// ─── Types ────────────────────────────────────────────────────────────────────

type Mode = 'WHOLESALE' | 'RETAIL';

interface CartItem {
  id: string;
  product: ProductResult;
  variant: ProductVariant;         // the specific size selected
  wholesalePrice: number;
  retailPrice: number | null;
  selectedPrice: number;
  quantity: number;
  total: number;
}

interface StagedProduct {
  product: ProductResult;
  selectedVariant: ProductVariant | null;
  wholesalePrice: number;
  retailPrice: number | null;
  recommendedPrice: number | null;
}

interface OrderNotification {
  status: OrderStatusPayload['status'];
  reason?: string;
  total?: number;
  seenAt: string;
}

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

const KIOSK_ADMIN_PIN = '1234';

// ─── Component ────────────────────────────────────────────────────────────────

export function CalculatorScreen() {
  const { branchId, employeeId, employeeName, kioskMode, clear } = useAuthStore();
  const { isOnline } = useNetwork();

  const [mode, setMode] = useState<Mode>('WHOLESALE');

  // Search
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ProductResult[]>([]);
  const [searching, setSearching] = useState(false);

  // Staged item — now includes size selection step
  const [staged, setStaged] = useState<StagedProduct | null>(null);
  const [quantity, setQuantity] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [loadingPrices, setLoadingPrices] = useState(false);
  const [loadingRec, setLoadingRec] = useState(false);

  // Pairing validation state
  const [pairingErrors, setPairingErrors] = useState<string[]>([]);
  const [pairingWarnings, setPairingWarnings] = useState<string[]>([]);
  const [validatingPairing, setValidatingPairing] = useState(false);

  // Order notes
  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);

  // Cart
  const [cart, setCart] = useState<CartItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQty, setEditQty] = useState('');
  const [editPrice, setEditPrice] = useState('');

  // Submission
  const [submitting, setSubmitting] = useState(false);
  const [pendingCount, setPendingCount] = useState(getPendingCount());
  const [sentOrder, setSentOrder] = useState<{
    items: CartItem[];
    total: number;
    mode: Mode;
    sentAt: string;
    queued?: boolean;
  } | null>(null);

  const [notification, setNotification] = useState<OrderNotification | null>(null);

  // Kiosk PIN
  const [showKioskPin, setShowKioskPin] = useState(false);
  const [kioskPin, setKioskPin] = useState('');
  const [pinError, setPinError] = useState(false);

  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const quantityRef = useRef<TextInput>(null);

  // ── Socket ────────────────────────────────────────────────────────────────
  const handleOrderStatus = useCallback((payload: OrderStatusPayload) => {
    Vibration.vibrate(payload.status === 'APPROVED' ? [0, 80] : [0, 80, 80, 80]);
    setNotification({
      status: payload.status,
      reason: payload.reason,
      total: payload.total,
      seenAt: new Date().toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' }),
    });
  }, []);
  useSocket(handleOrderStatus);

  // ── Queue listener ─────────────────────────────────────────────────────────
  useEffect(() => {
    startQueueListener((result) => {
      setPendingCount(getPendingCount());
      if (result.succeeded > 0) {
        Alert.alert('Orders synced', `${result.succeeded} queued order${result.succeeded > 1 ? 's' : ''} sent to admin.`);
      }
    });
  }, []);

  // ── Mode switch ────────────────────────────────────────────────────────────
  function handleModeSwitch(next: Mode) {
    if (cart.length > 0) {
      Alert.alert('Switch mode?', 'Changing mode will clear your current cart.', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Switch', style: 'destructive',
          onPress: () => {
            setMode(next); resetForm(); setCart([]);
            setEditingId(null); setSentOrder(null); setNotes('');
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

  // ── Select product (step 1 — pick the shoe) ────────────────────────────────
  async function handleSelectProduct(product: ProductResult) {
    setResults([]);
    setQuery(product.name);
    setQuantity('');
    setCustomPrice('');
    setLoadingPrices(true);

    try {
      const [prices, rec] = await Promise.all([
        getProductPrices(branchId!, product.id),
        mode === 'RETAIL'
          ? (() => {
              setLoadingRec(true);
              return getRecommendedPrice(branchId!, product.id).finally(() => setLoadingRec(false));
            })()
          : Promise.resolve(null),
      ]);

      const recAmount = rec?.amount ?? null;

      setStaged({
        product,
        selectedVariant: null,      // size not yet chosen
        wholesalePrice: prices.wholesalePrice,
        retailPrice: prices.retailPrice,
        recommendedPrice: recAmount,
      });

      if (mode === 'RETAIL' && recAmount) setCustomPrice(String(recAmount));
    } catch {
      Alert.alert('Error', 'Could not load prices for this product.');
    } finally {
      setLoadingPrices(false);
    }
  }

  // ── Select size (step 2 — pick the variant) ────────────────────────────────
  function handleSelectVariant(variant: ProductVariant) {
    setStaged((prev) => prev ? { ...prev, selectedVariant: variant } : prev);
    setTimeout(() => quantityRef.current?.focus(), 100);
  }

  function resolvedPrice(): number {
    if (!staged) return 0;
    if (mode === 'WHOLESALE') return staged.wholesalePrice;
    return customPrice ? parseFloat(customPrice) : staged.wholesalePrice;
  }

  // ── Add to cart ────────────────────────────────────────────────────────────
  function handleAddToCart() {
    if (!staged) return;

    if (!staged.selectedVariant) {
      Alert.alert('Select a size', 'Please select a size before adding to the order.');
      return;
    }

    const qty = parseInt(quantity, 10);
    if (!qty || qty < 1) {
      Alert.alert('Quantity required', 'Enter a quantity before adding.');
      return;
    }

    if (mode === 'RETAIL' && !customPrice) {
      Alert.alert('Price required', 'Enter a retail price before adding.');
      return;
    }

    Vibration.vibrate(40);
    const price = resolvedPrice();

    // If same product+variant already in cart, merge quantities.
    const existing = cart.findIndex(
      (c) => c.product.id === staged.product.id && c.variant.id === staged.selectedVariant!.id,
    );

    if (existing >= 0) {
      setCart((prev) =>
        prev.map((item, i) => {
          if (i !== existing) return item;
          const newQty = item.quantity + qty;
          return { ...item, quantity: newQty, total: newQty * item.selectedPrice };
        }),
      );
    } else {
      setCart((prev) => [
        ...prev,
        {
          id: uid(),
          product: staged.product,
          variant: staged.selectedVariant!,
          wholesalePrice: staged.wholesalePrice,
          retailPrice: staged.retailPrice,
          selectedPrice: price,
          quantity: qty,
          total: qty * price,
        },
      ]);
    }
    // Keep product staged — clear only size selection and quantity
    // so employee can immediately select another size from the same product.
    setStaged((prev) => prev ? { ...prev, selectedVariant: null } : prev);
    setQuantity('');
    setCustomPrice('');
  }

  // ── Edit ───────────────────────────────────────────────────────────────────
  function handleOpenEdit(item: CartItem) {
    setEditingId(item.id);
    setEditQty(String(item.quantity));
    setEditPrice(mode === 'RETAIL' ? String(item.selectedPrice) : '');
  }

  function handleSaveEdit(itemId: string) {
    const qty = parseInt(editQty, 10);
    if (!qty || qty < 1) { Alert.alert('Invalid quantity', 'Quantity must be at least 1.'); return; }
    Vibration.vibrate(40);
    setCart((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const newPrice = mode === 'RETAIL' && editPrice ? parseFloat(editPrice) : item.selectedPrice;
        return { ...item, quantity: qty, selectedPrice: newPrice, total: qty * newPrice };
      }),
    );
    setEditingId(null);
  }

  function handleCancelEdit() { setEditingId(null); setEditQty(''); setEditPrice(''); }
  function handleRemoveItem(id: string) {
    if (editingId === id) setEditingId(null);
    setCart((prev) => prev.filter((c) => c.id !== id));
    setPairingErrors([]);
    setPairingWarnings([]);
  }

  function resetForm() {
    setQuery(''); setResults([]); setStaged(null);
    setQuantity(''); setCustomPrice('');
  }

  // ── Pairing validation (wholesale only) ───────────────────────────────────
  async function runPairingValidation(currentCart: CartItem[]): Promise<boolean> {
    if (mode !== 'WHOLESALE' || currentCart.length === 0) return true;

    // Group cart items by product for validation.
    const byProduct = new Map<string, { productId: string; items: CartItem[] }>();
    for (const item of currentCart) {
      if (!byProduct.has(item.product.id)) {
        byProduct.set(item.product.id, { productId: item.product.id, items: [] });
      }
      byProduct.get(item.product.id)!.items.push(item);
    }

    // Only validate products that have the pairing rule.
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
        // Can't validate without a location — allow through with warning.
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
  async function handleSubmit() {
    if (cart.length === 0) {
      Alert.alert('Empty cart', 'Add at least one item before sending.');
      return;
    }

    // Run pairing validation for wholesale — block on errors.
    const pairingOk = await runPairingValidation(cart);
    if (!pairingOk) {
      // Errors already set in state — the UI shows them below the cart.
      Alert.alert(
        'Pairing rule violation',
        'This order does not satisfy the pairing rule. Review the errors below and adjust the order.',
      );
      return;
    }

    // If there are only warnings (leniency applied), ask for confirmation.
    if (pairingWarnings.length > 0 && mode === 'WHOLESALE') {
      const confirmed = await new Promise<boolean>((resolve) => {
        Alert.alert(
          'Pairing notice',
          pairingWarnings.join('\n') + '\n\nProceed with this order?',
          [
            { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
            { text: 'Proceed', onPress: () => resolve(true) },
          ],
        );
      });
      if (!confirmed) return;
    }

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
        setCart([]); resetForm(); setNotes(''); setEditingId(null);
        setPairingErrors([]); setPairingWarnings([]);
        return;
      }

      await api.post('/orders', orderPayload);
      Vibration.vibrate([0, 80]);
      setSentOrder({ items: [...cart], total: grandTotal, mode, sentAt, queued: false });
      setCart([]); resetForm(); setNotes(''); setEditingId(null);
      setPairingErrors([]); setPairingWarnings([]);
    } catch {
      enqueueOrder(orderPayload);
      setPendingCount(getPendingCount());
      Vibration.vibrate([0, 60, 60, 60]);
      setSentOrder({ items: [...cart], total: grandTotal, mode, sentAt, queued: true });
      setCart([]); resetForm(); setNotes(''); setEditingId(null);
      setPairingErrors([]); setPairingWarnings([]);
    } finally {
      setSubmitting(false);
    }
  }

  // ── Kiosk PIN ──────────────────────────────────────────────────────────────
  function handleKioskPinSubmit() {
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
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: clear },
    ]);
  }

  // ── Derived ────────────────────────────────────────────────────────────────
  const stagedQty = parseInt(quantity, 10) || 0;
  const stagedPrice = resolvedPrice();
  const stagedTotal = stagedQty * stagedPrice;
  const cartTotal = cart.reduce((sum, i) => sum + i.total, 0);

  const notifConfig = notification
    ? {
        APPROVED: { color: C.green, bg: C.greenDim, border: C.greenBorder, icon: '✓', label: 'Order approved' },
        REJECTED: { color: C.red, bg: '#4c0519', border: '#9f1239', icon: '✗', label: 'Order declined' },
        CANCELLED: { color: C.red, bg: '#4c0519', border: '#9f1239', icon: '✗', label: 'Order cancelled' },
        ON_HOLD: { color: C.amber, bg: '#451a03', border: '#92400e', icon: '⏸', label: 'Order on hold' },
      }[notification.status]
    : null;

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>Oasis Staff</Text>
          <Text style={styles.employeeName}>{employeeName ?? 'Staff'}</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.netDot}>
            <View style={[styles.netDotInner, { backgroundColor: isOnline ? C.green : C.red }]} />
            <Text style={[styles.netLabel, { color: isOnline ? C.green : C.red }]}>
              {isOnline ? 'Live' : 'Offline'}
            </Text>
          </View>
          {pendingCount > 0 && (
            <View style={styles.queueBadge}>
              <Text style={styles.queueBadgeText}>{pendingCount} queued</Text>
            </View>
          )}
          <View style={styles.modeToggle}>
            {(['WHOLESALE', 'RETAIL'] as Mode[]).map((m) => (
              <TouchableOpacity
                key={m}
                style={[styles.modeBtn, mode === m && styles.modeBtnActive]}
                onPress={() => handleModeSwitch(m)}
              >
                <Text style={[styles.modeBtnText, mode === m && styles.modeBtnTextActive]}>
                  {m === 'WHOLESALE' ? 'Wholesale' : 'Retail'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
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

        {/* Search */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Add item</Text>
          <View style={styles.searchWrap}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search product e.g. TN190"
              placeholderTextColor="#555"
              value={query}
              onChangeText={handleQueryChange}
              autoCorrect={false}
            />
            {searching && <ActivityIndicator color="#4f46e5" style={{ marginRight: 12 }} />}
          </View>
          {results.length > 0 && (
            <View style={styles.dropdown}>
              {results.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.dropdownItem}
                  onPress={() => handleSelectProduct(item)}
                >
                  <Text style={styles.dropdownSku}>
                    {item.variants.length > 0 ? item.variants[0].sku.split('-').slice(0, -1).join('-') : '—'}
                  </Text>
                  <Text style={styles.dropdownName}>{item.name}</Text>
                  {item.sizeRunMin && item.sizeRunMax && (
                    <Text style={styles.dropdownSizes}>{item.sizeRunMin}–{item.sizeRunMax}</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Loading prices */}
        {loadingPrices && (
          <View style={styles.loadingPrices}>
            <ActivityIndicator color="#4f46e5" />
            <Text style={styles.loadingPricesText}>Loading prices…</Text>
          </View>
        )}

        {/* Staged card — step 1: product selected, step 2: pick a size */}
        {staged && !loadingPrices && (
          <View style={styles.stagedCard}>
            <View style={styles.stagedHeader}>
              <View>
                <Text style={styles.stagedName}>{staged.product.name}</Text>
                {staged.selectedVariant ? (
                  <Text style={styles.stagedSku}>
                    {staged.selectedVariant.sku} · size {staged.selectedVariant.size}
                  </Text>
                ) : (
                  <Text style={[styles.stagedSku, { color: C.amber }]}>Select a size below</Text>
                )}
              </View>
              <Pressable onPress={resetForm} hitSlop={8}>
                <Text style={styles.clearStagedText}>✕</Text>
              </Pressable>
            </View>

            {/* Size selector — grouped by size group */}
            {staged.product.variants.length > 0 && (() => {
              const hasRealSizes = staged.product.variants.some((v) => v.size !== 'DEFAULT');
              const sizeGroups = staged.product.sizeGroups ?? [];

              if (!hasRealSizes) {
                // No size groups configured yet — show nothing, force selection
                return (
                  <View>
                    <Text style={[styles.sizeSelectorLabel, { color: C.amber }]}>
                      No sizes configured — contact admin
                    </Text>
                  </View>
                );
              }

              if (sizeGroups.length > 0) {
                // Show variants grouped by size group
                return (
                  <View style={{ gap: 12 }}>
                    {sizeGroups.map((group) => (
                      <View key={group.id}>
                        <Text style={styles.sizeSelectorLabel}>{group.name}</Text>
                        <View style={styles.sizeGrid}>
                          {group.variants
                            .sort((a, b) => parseFloat(a.size) - parseFloat(b.size))
                            .map((v) => (
                              <TouchableOpacity
                                key={v.id}
                                style={[
                                  styles.sizeChip,
                                  staged.selectedVariant?.id === v.id && styles.sizeChipSelected,
                                ]}
                                onPress={() => handleSelectVariant(v)}
                              >
                                <Text style={[
                                  styles.sizeChipText,
                                  staged.selectedVariant?.id === v.id && styles.sizeChipTextSelected,
                                ]}>
                                  {v.size}
                                </Text>
                              </TouchableOpacity>
                            ))}
                        </View>
                      </View>
                    ))}
                  </View>
                );
              }

              // Fallback: flat list of non-DEFAULT variants
              return (
                <View>
                  <Text style={styles.sizeSelectorLabel}>Size</Text>
                  <View style={styles.sizeGrid}>
                    {staged.product.variants
                      .filter((v) => v.size !== 'DEFAULT')
                      .sort((a, b) => parseFloat(a.size) - parseFloat(b.size))
                      .map((v) => (
                        <TouchableOpacity
                          key={v.id}
                          style={[
                            styles.sizeChip,
                            staged.selectedVariant?.id === v.id && styles.sizeChipSelected,
                          ]}
                          onPress={() => handleSelectVariant(v)}
                        >
                          <Text style={[
                            styles.sizeChipText,
                            staged.selectedVariant?.id === v.id && styles.sizeChipTextSelected,
                          ]}>
                            {v.size}
                          </Text>
                        </TouchableOpacity>
                      ))}
                  </View>
                </View>
              );
            })()}

            <View style={styles.stagedPriceRow}>
              <Text style={styles.stagedPriceLabel}>Wholesale</Text>
              <Text style={styles.stagedPriceValue}>
                {staged.wholesalePrice > 0
                  ? `KES ${staged.wholesalePrice.toLocaleString()}`
                  : 'No price set'}
              </Text>
            </View>

            {mode === 'RETAIL' && (
              <View style={styles.retailSection}>
                {loadingRec ? (
                  <View style={styles.recChip}>
                    <ActivityIndicator size="small" color={C.green} />
                    <Text style={[styles.recChipLabel, { marginLeft: 8 }]}>Getting AI price…</Text>
                  </View>
                ) : staged.recommendedPrice ? (
                  <TouchableOpacity
                    style={styles.recChip}
                    onPress={() => setCustomPrice(String(staged.recommendedPrice))}
                  >
                    <Text style={styles.recChipLabel}>AI rec</Text>
                    <Text style={styles.recChipValue}>KES {staged.recommendedPrice.toLocaleString()}</Text>
                    <Text style={styles.recChipTap}>↵ use</Text>
                  </TouchableOpacity>
                ) : null}
                <TextInput
                  style={styles.priceInput}
                  placeholder="Retail price (KES)"
                  placeholderTextColor="#555"
                  keyboardType="numeric"
                  value={customPrice}
                  onChangeText={setCustomPrice}
                />
              </View>
            )}

            <View style={styles.qtyRow}>
              <TextInput
                ref={quantityRef}
                style={styles.qtyInput}
                placeholder="Qty"
                placeholderTextColor="#555"
                keyboardType="number-pad"
                value={quantity}
                onChangeText={setQuantity}
              />
              {stagedQty > 0 && staged.selectedVariant && (
                <View style={styles.previewTotal}>
                  <Text style={styles.previewTotalLabel}>Preview</Text>
                  <Text style={styles.previewTotalValue}>KES {stagedTotal.toLocaleString()}</Text>
                </View>
              )}
            </View>

            {/* Cart summary for this product */}
            {cart.filter((c) => c.product.id === staged.product.id).length > 0 && (
              <View style={styles.cartSummaryBox}>
                <Text style={styles.cartSummaryTitle}>Added so far:</Text>
                {cart
                  .filter((c) => c.product.id === staged.product.id)
                  .map((c) => (
                    <Text key={c.id} style={styles.cartSummaryRow}>
                      · Size {c.variant.size} × {c.quantity} pairs
                    </Text>
                  ))}
                <Text style={styles.cartSummaryHint}>
                  {mode === 'WHOLESALE'
                    ? 'Select mirror sizes to satisfy pairing rule'
                    : 'Add more sizes or tap Done'}
                </Text>
              </View>
            )}

            <View style={styles.addBtnRow}>
              <TouchableOpacity
                style={[styles.addBtn, { flex: 1 }, !staged.selectedVariant && { opacity: 0.5 }]}
                onPress={handleAddToCart}
                disabled={!staged.selectedVariant}
              >
                <Text style={styles.addBtnText}>
                  {cart.some((c) => c.product.id === staged.product.id)
                    ? '+ Add another size'
                    : '+ Add to order'}
                </Text>
              </TouchableOpacity>
              {cart.some((c) => c.product.id === staged.product.id) && (
                <TouchableOpacity
                  style={styles.doneBtn}
                  onPress={resetForm}
                >
                  <Text style={styles.doneBtnText}>Done</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {/* Cart */}
        {cart.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>
              Order · {cart.length} {cart.length === 1 ? 'item' : 'items'}
            </Text>

            {/* Pairing errors */}
            {pairingErrors.length > 0 && (
              <View style={styles.pairingErrorBox}>
                <Text style={styles.pairingErrorTitle}>Pairing rule violation</Text>
                {pairingErrors.map((err, i) => (
                  <Text key={i} style={styles.pairingErrorText}>· {err}</Text>
                ))}
              </View>
            )}

            {/* Pairing warnings */}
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
                          <TouchableOpacity onPress={handleCancelEdit} hitSlop={6}>
                            <Text style={styles.actionCancel}>Cancel</Text>
                          </TouchableOpacity>
                        ) : (
                          <>
                            <TouchableOpacity onPress={() => handleOpenEdit(item)} hitSlop={6}>
                              <Text style={styles.actionEdit}>Edit</Text>
                            </TouchableOpacity>
                            <Text style={styles.actionDivider}>·</Text>
                            <TouchableOpacity onPress={() => handleRemoveItem(item.id)} hitSlop={6}>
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
                          <TextInput
                            style={styles.editInput}
                            keyboardType="numeric"
                            value={editPrice}
                            onChangeText={setEditPrice}
                            placeholder="Retail price"
                            placeholderTextColor="#555"
                            selectTextOnFocus
                          />
                        </View>
                      )}
                      <View style={styles.editField}>
                        <Text style={styles.editFieldLabel}>Quantity</Text>
                        <TextInput
                          style={styles.editInput}
                          keyboardType="number-pad"
                          value={editQty}
                          onChangeText={setEditQty}
                          placeholder="Quantity"
                          placeholderTextColor="#555"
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
                        <TouchableOpacity style={styles.editDiscardBtn} onPress={handleCancelEdit}>
                          <Text style={styles.editDiscardText}>Discard</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.editSaveBtn} onPress={() => handleSaveEdit(item.id)}>
                          <Text style={styles.editSaveText}>Save changes</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  )}
                </View>
              );
            })}

            <TouchableOpacity style={styles.notesToggle} onPress={() => setShowNotes((v) => !v)}>
              <Text style={styles.notesToggleText}>
                {showNotes ? '▾ Hide note' : '▸ Add a note to admin'}
              </Text>
            </TouchableOpacity>
            {showNotes && (
              <TextInput
                style={styles.notesInput}
                placeholder="e.g. Customer wants delivery..."
                placeholderTextColor="#555"
                multiline
                numberOfLines={3}
                value={notes}
                onChangeText={setNotes}
              />
            )}

            <View style={styles.grandTotalRow}>
              <Text style={styles.grandTotalLabel}>Grand total</Text>
              <Text style={styles.grandTotalValue}>KES {cartTotal.toLocaleString()}</Text>
            </View>

            <TouchableOpacity
              style={[styles.submitBtn, (submitting || validatingPairing) && styles.submitBtnDisabled]}
              onPress={handleSubmit}
              disabled={submitting || validatingPairing}
            >
              {submitting || validatingPairing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitBtnText}>
                  {isOnline
                    ? `Send to admin · ${cart.length} ${cart.length === 1 ? 'item' : 'items'}`
                    : `Queue order · ${cart.length} ${cart.length === 1 ? 'item' : 'items'}`}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Sent receipt */}
        {sentOrder && (
          <View style={[styles.receiptCard, sentOrder.queued && styles.receiptCardQueued]}>
            <View style={styles.receiptHeader}>
              <View style={[styles.receiptBadge, sentOrder.queued && styles.receiptBadgeQueued]}>
                <Text style={[styles.receiptBadgeText, sentOrder.queued && { color: C.amber }]}>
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
              <Text style={[styles.receiptTotalValue, sentOrder.queued && { color: C.amber }]}>
                KES {sentOrder.total.toLocaleString()}
              </Text>
            </View>
            <TouchableOpacity style={styles.newOrderBtn} onPress={() => setSentOrder(null)}>
              <Text style={styles.newOrderBtnText}>New order</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Kiosk PIN modal */}
      <Modal visible={showKioskPin} transparent animationType="fade" onRequestClose={() => setShowKioskPin(false)}>
        <View style={styles.pinOverlay}>
          <View style={styles.pinCard}>
            <Text style={styles.pinTitle}>Admin unlock</Text>
            <Text style={styles.pinSubtitle}>Enter admin PIN to exit kiosk mode</Text>
            <TextInput
              style={[styles.pinInput, pinError && styles.pinInputError]}
              placeholder="PIN"
              placeholderTextColor="#555"
              secureTextEntry
              keyboardType="number-pad"
              value={kioskPin}
              onChangeText={(t) => { setKioskPin(t); setPinError(false); }}
              maxLength={8}
              autoFocus
            />
            {pinError && <Text style={styles.pinError}>Incorrect PIN. Try again.</Text>}
            <View style={styles.pinActions}>
              <TouchableOpacity style={styles.pinCancelBtn} onPress={() => { setShowKioskPin(false); setKioskPin(''); setPinError(false); }}>
                <Text style={styles.pinCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.pinSubmitBtn} onPress={handleKioskPinSubmit}>
                <Text style={styles.pinSubmitText}>Unlock</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

// ─── Design tokens ────────────────────────────────────────────────────────────

const C = {
  bg: '#0a0a0a', surface: '#141414', surfaceHigh: '#1e1e1e',
  border: '#2a2a2a', borderLight: '#1f1f1f',
  accent: '#4f46e5', accentDim: '#1e1b4b', accentBorder: '#312e81',
  green: '#22c55e', greenDim: '#14532d', greenBorder: '#166534',
  red: '#e11d48', amber: '#f59e0b', amberDim: '#451a03',
  text: '#f4f4f5', textMid: '#a1a1aa', textDim: '#52525b',
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 18, paddingTop: Platform.OS === 'android' ? 48 : 56,
    paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: C.border, backgroundColor: C.surface,
  },
  brand: { color: C.accent, fontSize: 11, fontWeight: '700', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 2 },
  employeeName: { color: C.text, fontSize: 16, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  netDot: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  netDotInner: { width: 7, height: 7, borderRadius: 4 },
  netLabel: { fontSize: 10, fontWeight: '700' },
  queueBadge: { backgroundColor: C.amberDim, borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3, borderWidth: 1, borderColor: '#92400e' },
  queueBadgeText: { color: C.amber, fontSize: 10, fontWeight: '700' },
  modeToggle: { flexDirection: 'row', backgroundColor: C.bg, borderRadius: 8, padding: 3, borderWidth: 1, borderColor: C.border },
  modeBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  modeBtnActive: { backgroundColor: C.accent },
  modeBtnText: { color: C.textDim, fontSize: 11, fontWeight: '700' },
  modeBtnTextActive: { color: '#fff' },
  logoutBtn: { backgroundColor: C.surfaceHigh, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 7, borderWidth: 1, borderColor: C.border },
  logoutText: { color: C.red, fontSize: 12, fontWeight: '700' },
  kioskBanner: { backgroundColor: '#1c1400', borderBottomWidth: 1, borderBottomColor: '#92400e', paddingVertical: 9, alignItems: 'center' },
  kioskBannerText: { color: C.amber, fontSize: 12, fontWeight: '700' },
  notifBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, gap: 10 },
  notifIcon: { fontSize: 18, fontWeight: '800', minWidth: 22, textAlign: 'center' },
  notifBody: { flex: 1 },
  notifTitle: { fontSize: 13, fontWeight: '700' },
  notifReason: { color: '#a1a1aa', fontSize: 12, marginTop: 1 },
  notifTime: { color: '#52525b', fontSize: 11, marginTop: 2 },
  notifDismiss: { color: '#52525b', fontSize: 16, paddingHorizontal: 4 },
  offlineBanner: { backgroundColor: '#1c0a00', borderBottomWidth: 1, borderBottomColor: '#7c2d12', paddingVertical: 8, paddingHorizontal: 16 },
  offlineBannerText: { color: '#fb923c', fontSize: 12, fontWeight: '600' },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, gap: 16, paddingBottom: 48 },
  section: { gap: 10 },
  sectionLabel: { color: C.textDim, fontSize: 11, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surface, borderRadius: 10, borderWidth: 1, borderColor: C.border },
  searchInput: { flex: 1, color: C.text, fontSize: 15, paddingVertical: 13, paddingHorizontal: 14 },
  dropdown: { backgroundColor: C.surface, borderRadius: 10, borderWidth: 1, borderColor: C.border, overflow: 'hidden' },
  dropdownItem: { paddingHorizontal: 14, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: C.borderLight, flexDirection: 'row', alignItems: 'center', gap: 10 },
  dropdownSku: { color: C.accent, fontSize: 11, fontWeight: '700', letterSpacing: 0.5, minWidth: 56 },
  dropdownName: { color: C.text, fontSize: 14, flex: 1 },
  dropdownSizes: { color: C.textDim, fontSize: 11 },
  loadingPrices: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 16, backgroundColor: C.surface, borderRadius: 12, borderWidth: 1, borderColor: C.border },
  loadingPricesText: { color: C.textMid, fontSize: 14 },
  stagedCard: { backgroundColor: C.surface, borderRadius: 14, borderWidth: 1, borderColor: C.border, padding: 16, gap: 12 },
  stagedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  stagedName: { color: C.text, fontSize: 17, fontWeight: '700' },
  stagedSku: { color: C.accent, fontSize: 11, fontWeight: '700', letterSpacing: 0.5, marginTop: 2 },
  clearStagedText: { color: C.textDim, fontSize: 16, padding: 4 },
  sizeSelectorLabel: { color: C.textDim, fontSize: 11, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 },
  sizeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sizeChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8, backgroundColor: C.surfaceHigh, borderWidth: 1, borderColor: C.border },
  sizeChipSelected: { backgroundColor: C.accentDim, borderColor: C.accentBorder },
  sizeChipText: { color: C.textMid, fontSize: 14, fontWeight: '600' },
  sizeChipTextSelected: { color: C.accent },
  stagedPriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderTopWidth: 1, borderTopColor: C.borderLight, borderBottomWidth: 1, borderBottomColor: C.borderLight },
  stagedPriceLabel: { color: C.textMid, fontSize: 13 },
  stagedPriceValue: { color: C.text, fontSize: 16, fontWeight: '600' },
  retailSection: { gap: 8 },
  recChip: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.greenDim, borderRadius: 8, borderWidth: 1, borderColor: C.greenBorder, paddingHorizontal: 12, paddingVertical: 9 },
  recChipLabel: { color: C.green, fontSize: 10, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  recChipValue: { color: C.green, fontSize: 14, fontWeight: '700', flex: 1 },
  recChipTap: { color: C.green, fontSize: 11, opacity: 0.6 },
  priceInput: { backgroundColor: C.surfaceHigh, borderRadius: 8, borderWidth: 1, borderColor: C.border, paddingHorizontal: 13, paddingVertical: 11, color: C.text, fontSize: 15 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qtyInput: { flex: 1, backgroundColor: C.surfaceHigh, borderRadius: 8, borderWidth: 1, borderColor: C.border, paddingHorizontal: 13, paddingVertical: 11, color: C.text, fontSize: 15 },
  previewTotal: { flex: 1, alignItems: 'flex-end' },
  previewTotalLabel: { color: C.textDim, fontSize: 10, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  previewTotalValue: { color: C.text, fontSize: 15, fontWeight: '700' },
  addBtn: { backgroundColor: C.accent, borderRadius: 8, paddingVertical: 12, alignItems: 'center', marginTop: 4 },
  addBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  pairingErrorBox: { backgroundColor: '#4c0519', borderRadius: 10, borderWidth: 1, borderColor: '#9f1239', padding: 12, gap: 4 },
  pairingErrorTitle: { color: '#fda4af', fontSize: 13, fontWeight: '700', marginBottom: 4 },
  pairingErrorText: { color: '#fda4af', fontSize: 13 },
  pairingWarnBox: { backgroundColor: '#451a03', borderRadius: 10, borderWidth: 1, borderColor: '#92400e', padding: 12, gap: 4 },
  pairingWarnText: { color: C.amber, fontSize: 13 },
  cartRow: { backgroundColor: C.surface, borderRadius: 12, borderWidth: 1, borderColor: C.border, overflow: 'hidden' },
  cartRowEditing: { borderColor: C.accentBorder },
  cartRowMain: { flexDirection: 'row', padding: 14, gap: 12 },
  cartRowIndex: { width: 24, height: 24, borderRadius: 12, backgroundColor: C.surfaceHigh, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  cartRowIndexText: { color: C.textMid, fontSize: 12, fontWeight: '700' },
  cartRowInfo: { flex: 1 },
  cartRowName: { color: C.text, fontSize: 15, fontWeight: '600' },
  cartRowSku: { color: C.textMid, fontSize: 11, marginTop: 2 },
  cartRowMeta: { color: C.textDim, fontSize: 13, marginTop: 4 },
  cartRowRight: { alignItems: 'flex-end', justifyContent: 'space-between' },
  cartRowTotal: { color: C.text, fontSize: 15, fontWeight: '700' },
  cartRowActions: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionEdit: { color: C.accent, fontSize: 12, fontWeight: '600' },
  actionDivider: { color: C.textDim, fontSize: 12 },
  actionRemove: { color: C.red, fontSize: 12, fontWeight: '600' },
  actionCancel: { color: C.textMid, fontSize: 12, fontWeight: '600' },
  editPanel: { backgroundColor: C.surfaceHigh, padding: 14, gap: 12 },
  editPanelDivider: { height: 1, backgroundColor: C.border, position: 'absolute', top: 0, left: 14, right: 14 },
  editPanelTitle: { color: C.text, fontSize: 13, fontWeight: '700' },
  editField: { gap: 6 },
  editFieldLabel: { color: C.textMid, fontSize: 12 },
  editInput: { backgroundColor: C.surface, borderRadius: 8, borderWidth: 1, borderColor: C.border, paddingHorizontal: 12, paddingVertical: 10, color: C.text, fontSize: 15 },
  editPreviewRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  editPreviewLabel: { color: C.textMid, fontSize: 13 },
  editPreviewValue: { color: C.text, fontSize: 15, fontWeight: '700' },
  editActions: { flexDirection: 'row', gap: 10, marginTop: 4 },
  editDiscardBtn: { flex: 1, backgroundColor: C.surface, borderRadius: 8, borderWidth: 1, borderColor: C.border, paddingVertical: 10, alignItems: 'center' },
  editDiscardText: { color: C.textMid, fontSize: 14, fontWeight: '600' },
  editSaveBtn: { flex: 1, backgroundColor: C.accent, borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  editSaveText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  notesToggle: { alignSelf: 'flex-start', paddingVertical: 4 },
  notesToggleText: { color: C.accent, fontSize: 13, fontWeight: '600' },
  notesInput: { backgroundColor: C.surface, borderRadius: 10, borderWidth: 1, borderColor: C.border, paddingHorizontal: 14, paddingVertical: 12, color: C.text, fontSize: 14, textAlignVertical: 'top' },
  grandTotalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderTopWidth: 1, borderTopColor: C.borderLight, marginTop: 8 },
  grandTotalLabel: { color: C.text, fontSize: 16, fontWeight: '700' },
  grandTotalValue: { color: C.green, fontSize: 20, fontWeight: '800' },
  submitBtn: { backgroundColor: C.green, borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  submitBtnDisabled: { opacity: 0.7 },
  submitBtnText: { color: '#000', fontSize: 16, fontWeight: '800' },
  receiptCard: { backgroundColor: '#0f172a', borderRadius: 14, borderWidth: 1, borderColor: '#1e293b', padding: 16, gap: 12 },
  receiptCardQueued: { backgroundColor: '#1c1400', borderColor: '#7c2d12' },
  receiptHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  receiptBadge: { backgroundColor: C.greenDim, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1, borderColor: C.greenBorder },
  receiptBadgeQueued: { backgroundColor: '#451a03', borderColor: '#92400e' },
  receiptBadgeText: { color: C.green, fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
  receiptTime: { color: C.textMid, fontSize: 13, flex: 1 },
  receiptMode: { color: C.textDim, fontSize: 12, fontWeight: '700' },
  receiptQueuedHint: { color: '#fb923c', fontSize: 12, fontStyle: 'italic' },
  receiptHint: { color: C.textDim, fontSize: 12, fontStyle: 'italic' },
  receiptRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  receiptRowNum: { color: C.textDim, fontSize: 13, width: 16 },
  receiptRowInfo: { flex: 1 },
  receiptRowName: { color: C.text, fontSize: 14 },
  receiptRowMeta: { color: C.textMid, fontSize: 12, marginTop: 2 },
  receiptRowTotal: { color: C.text, fontSize: 14, fontWeight: '600' },
  receiptTotalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 12, borderTopWidth: 1, borderTopColor: '#1e293b', marginTop: 4 },
  receiptTotalLabel: { color: C.text, fontSize: 15, fontWeight: '700' },
  receiptTotalValue: { color: C.green, fontSize: 16, fontWeight: '700' },
  newOrderBtn: { backgroundColor: C.surfaceHigh, borderRadius: 8, paddingVertical: 12, alignItems: 'center', marginTop: 8, borderWidth: 1, borderColor: C.border },
  newOrderBtnText: { color: C.text, fontSize: 14, fontWeight: '700' },
  pinOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', padding: 24 },
  pinCard: { backgroundColor: C.surface, borderRadius: 16, padding: 20, borderWidth: 1, borderColor: C.border },
  pinTitle: { color: C.text, fontSize: 18, fontWeight: '700', marginBottom: 4 },
  pinSubtitle: { color: C.textMid, fontSize: 14, marginBottom: 16 },
  pinInput: { backgroundColor: C.surfaceHigh, borderRadius: 10, borderWidth: 1, borderColor: C.border, paddingHorizontal: 16, paddingVertical: 14, color: C.text, fontSize: 20, textAlign: 'center', letterSpacing: 8, marginBottom: 8 },
  pinInputError: { borderColor: C.red },
  pinError: { color: C.red, fontSize: 13, textAlign: 'center', marginBottom: 8 },
  pinActions: { flexDirection: 'row', gap: 12, marginTop: 8 },
  pinCancelBtn: { flex: 1, backgroundColor: C.surfaceHigh, borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  pinCancelText: { color: C.text, fontSize: 15, fontWeight: '600' },
  pinSubmitBtn: { flex: 1, backgroundColor: C.accent, borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  pinSubmitText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  // textMid needed by loadingPrices
  textMid: { color: C.textMid },
  cartSummaryBox: { backgroundColor: C.accentDim, borderRadius: 8, borderWidth: 1, borderColor: C.accentBorder, padding: 10, gap: 4 },
  cartSummaryTitle: { color: C.accent, fontSize: 11, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  cartSummaryRow: { color: C.text, fontSize: 13 },
  cartSummaryHint: { color: C.textMid, fontSize: 11, marginTop: 4, fontStyle: 'italic' },
  addBtnRow: { flexDirection: 'row', gap: 8 },
  doneBtn: { backgroundColor: C.greenDim, borderRadius: 8, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center', borderWidth: 1, borderColor: C.greenBorder },
  doneBtnText: { color: C.green, fontSize: 15, fontWeight: '700' },
});
