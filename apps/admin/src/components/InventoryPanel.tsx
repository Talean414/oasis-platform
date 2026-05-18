'use client';

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useState,
} from 'react';

import {
  addGlobalStock,
  createPrice,
  createProduct,
  discontinueProduct,
  fetchBranchInventory,
  fetchEffectivePrice,
  fetchGlobalInventory,
  fetchPrimaryBranch,
  fetchProducts,
  reactivateProduct,
  transferToBranch,
  updatePrice,
  updateProduct,
} from '../services/api';

import { useAdminAuthStore } from '../store/auth.store';
import styles from './InventoryPanel.module.css';

// ─── Types ────────────────────────────────────────────────────────────────────

type InventoryTab = 'global' | 'branch' | 'products';

interface Product {
  id: string;
  sku: string;
  name: string;
  description?: string;
  status: 'ACTIVE' | 'DISCONTINUED';
  globalInventory?: {
    totalAvailable: number;
    totalReserved: number;
    totalDamaged: number;
  };
}

interface PriceData {
  own: { id: string; amount: string } | null;
  inherited: { id: string; amount: string } | null;
  effectiveAmount: string | null;
  isInherited: boolean;
  primaryBranchId: string;
}

interface ProductWithPrice extends Product {
  priceData?: PriceData;
  priceLoading?: boolean;
}

interface GlobalInventoryItem {
  id: string;
  productId: string;
  totalAvailable: number;
  totalReserved: number;
  totalDamaged: number;
  product: { id: string; sku: string; name: string; status: string };
}

interface BranchInventoryItem {
  id: string;
  productId: string;
  availableQuantity: number;
  reservedQuantity: number;
  product: { sku: string; name: string };
}

export interface InventoryPanelHandle {
  refreshGlobal: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export const InventoryPanel = forwardRef<InventoryPanelHandle>((_, ref) => {
  const { role, branchId } = useAdminAuthStore();
  const isSuperAdmin = role === 'SUPER_ADMIN';

  const [tab, setTab] = useState<InventoryTab>('global');
  const [primaryBranchId, setPrimaryBranchId] = useState<string>('');
  const isPrimaryBranch = !!branchId && branchId === primaryBranchId;

  // ── Products state ───────────────────────────────────────────────────────────
  const [products, setProducts] = useState<ProductWithPrice[]>([]);
  const [productsTotal, setProductsTotal] = useState(0);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [productFilter, setProductFilter] = useState<'ACTIVE' | 'DISCONTINUED' | 'ALL'>('ACTIVE');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({ sku: '', name: '', description: '', wholesalePrice: '' });
  const [editingProduct, setEditingProduct] = useState<ProductWithPrice | null>(null);
  const [editingPriceFor, setEditingPriceFor] = useState<string | null>(null);
  const [editingPriceVal, setEditingPriceVal] = useState('');
  const [editingPriceReason, setEditingPriceReason] = useState('');

  // ── Global inventory state ───────────────────────────────────────────────────
  const [globalItems, setGlobalItems] = useState<GlobalInventoryItem[]>([]);
  const [globalTotal, setGlobalTotal] = useState(0);
  const [loadingGlobal, setLoadingGlobal] = useState(false);
  const [addStockFor, setAddStockFor] = useState<GlobalInventoryItem | null>(null);
  const [addStockQty, setAddStockQty] = useState('');
  const [addStockReason, setAddStockReason] = useState('');
  const [transferFor, setTransferFor] = useState<GlobalInventoryItem | null>(null);
  const [transferQty, setTransferQty] = useState('');
  const [transferBranch, setTransferBranch] = useState('');
  const [transferReason, setTransferReason] = useState('');

  // ── Branch inventory state ───────────────────────────────────────────────────
  const [branchItems, setBranchItems] = useState<BranchInventoryItem[]>([]);
  const [loadingBranch, setLoadingBranch] = useState(false);

  // ── UI state ─────────────────────────────────────────────────────────────────
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function flash(msg: string, isError = false) {
    if (isError) {
      setError(msg);
      setTimeout(() => setError(''), 4000);
    } else {
      setSuccess(msg);
      setTimeout(() => setSuccess(''), 3000);
    }
  }

  // ── Bootstrap primary branch ──────────────────────────────────────────────────
  useEffect(() => {
    fetchPrimaryBranch()
      .then((r) => setPrimaryBranchId(r.primaryBranchId))
      .catch(() => {});
  }, []);

  // ── Loaders ───────────────────────────────────────────────────────────────────

  const loadProducts = useCallback(async () => {
    if (!branchId) return;
    setLoadingProducts(true);
    try {
      const result = await fetchProducts({
        status: productFilter === 'ALL' ? undefined : productFilter,
      });

      // Show products immediately with loading price state
      setProducts(result.products.map((p: Product) => ({ ...p, priceLoading: true })));
      setProductsTotal(result.total);

      // Fetch all effective prices in parallel
      const priceResults = await Promise.allSettled(
        result.products.map((p: Product) => fetchEffectivePrice(branchId, p.id)),
      );

      setProducts(
        result.products.map((p: Product, i: number) => ({
          ...p,
          priceLoading: false,
          priceData: priceResults[i].status === 'fulfilled'
            ? (priceResults[i] as PromiseFulfilledResult<PriceData>).value
            : undefined,
        })),
      );
    } catch {
      flash('Failed to load products', true);
      setLoadingProducts(false);
    } finally {
      setLoadingProducts(false);
    }
  }, [productFilter, branchId]);

  const loadGlobal = useCallback(async () => {
    setLoadingGlobal(true);
    try {
      const result = await fetchGlobalInventory();
      setGlobalItems(result.items);
      setGlobalTotal(result.total);
    } catch {
      flash('Failed to load global inventory', true);
    } finally {
      setLoadingGlobal(false);
    }
  }, []);

  const loadBranch = useCallback(async () => {
    setLoadingBranch(true);
    try {
      const items = await fetchBranchInventory();
      setBranchItems(items);
    } catch {
      flash('Failed to load branch inventory', true);
    } finally {
      setLoadingBranch(false);
    }
  }, []);

  useImperativeHandle(ref, () => ({ refreshGlobal: loadGlobal }), [loadGlobal]);

  useEffect(() => {
    if (tab === 'products') loadProducts();
    if (tab === 'global') loadGlobal();
    if (tab === 'branch') loadBranch();
  }, [tab, loadProducts, loadGlobal, loadBranch]);

  useEffect(() => {
    if (tab === 'products') loadProducts();
  }, [productFilter]);

  // ── Product actions ────────────────────────────────────────────────────────────

  async function handleCreateProduct() {
    if (!newProduct.sku || !newProduct.name) {
      flash('SKU and name are required', true);
      return;
    }
    setActionLoading(true);
    try {
      const created = await createProduct({
        sku: newProduct.sku,
        name: newProduct.name,
        description: newProduct.description || undefined,
      });

      if (newProduct.wholesalePrice && parseFloat(newProduct.wholesalePrice) > 0) {
        await createPrice({
          productId: created.id,
          pricingType: 'WHOLESALE',
          amount: parseFloat(newProduct.wholesalePrice),
          reason: 'Initial price on product creation',
        });
      }

      setShowAddProduct(false);
      setNewProduct({ sku: '', name: '', description: '', wholesalePrice: '' });
      flash('Product created');
      loadProducts();
      loadGlobal();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to create product', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleUpdateProduct() {
    if (!editingProduct) return;
    setActionLoading(true);
    try {
      await updateProduct(editingProduct.id, {
        name: editingProduct.name,
        description: editingProduct.description,
      });
      setEditingProduct(null);
      flash('Product updated');
      loadProducts();
    } catch {
      flash('Failed to update product', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDiscontinue(product: ProductWithPrice) {
    if (!confirm(`Discontinue "${product.name}"? It will no longer appear in employee search.`)) return;
    setActionLoading(true);
    try {
      await discontinueProduct(product.id);
      flash(`${product.name} discontinued`);
      loadProducts();
    } catch {
      flash('Failed to discontinue product', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleReactivate(product: ProductWithPrice) {
    setActionLoading(true);
    try {
      await reactivateProduct(product.id);
      flash(`${product.name} reactivated`);
      loadProducts();
    } catch {
      flash('Failed to reactivate product', true);
    } finally {
      setActionLoading(false);
    }
  }

  // ── Price actions ──────────────────────────────────────────────────────────────

  function openPriceEdit(product: ProductWithPrice) {
    setEditingPriceFor(product.id);
    setEditingPriceVal(
      product.priceData?.effectiveAmount
        ? String(Math.round(Number(product.priceData.effectiveAmount)))
        : '',
    );
    setEditingPriceReason('');
    setEditingProduct(null);
  }

  function closePriceEdit() {
    setEditingPriceFor(null);
    setEditingPriceVal('');
    setEditingPriceReason('');
  }

  async function handleSavePrice(product: ProductWithPrice) {
    const amount = parseFloat(editingPriceVal);
    if (!amount || amount < 0) { flash('Enter a valid price', true); return; }
    setActionLoading(true);
    try {
      if (product.priceData?.own?.id) {
        await updatePrice(product.priceData.own.id, {
          amount,
          reason: editingPriceReason || undefined,
        });
      } else {
        await createPrice({
          productId: product.id,
          pricingType: 'WHOLESALE',
          amount,
          reason: editingPriceReason || undefined,
        });
      }
      flash('Price updated');
      closePriceEdit();
      loadProducts();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to update price', true);
    } finally {
      setActionLoading(false);
    }
  }

  // ── Stock actions ──────────────────────────────────────────────────────────────

  function resetAddStock() {
    setAddStockFor(null); setAddStockQty(''); setAddStockReason('');
  }

  function resetTransfer() {
    setTransferFor(null); setTransferQty(''); setTransferBranch(''); setTransferReason('');
  }

  async function handleAddStock() {
    if (!addStockFor || !addStockQty) return;
    const qty = parseInt(addStockQty, 10);
    if (!qty || qty < 1) { flash('Enter a valid quantity', true); return; }
    setActionLoading(true);
    try {
      await addGlobalStock(addStockFor.productId, { quantity: qty, reason: addStockReason || undefined });
      flash(`Added ${qty} units to global stock`);
      resetAddStock();
      loadGlobal();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to add stock', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleTransfer() {
    if (!transferFor || !transferQty) return;
    const qty = parseInt(transferQty, 10);
    if (!qty || qty < 1) { flash('Enter a valid quantity', true); return; }
    if (isSuperAdmin && !transferBranch) { flash('Enter destination branch ID', true); return; }
    setActionLoading(true);
    try {
      await transferToBranch({
        productId: transferFor.productId,
        quantity: qty,
        destinationBranchId: isSuperAdmin ? transferBranch : undefined,
        reason: transferReason || undefined,
      });
      flash(`Transferred ${qty} units to ${isSuperAdmin ? transferBranch : 'your branch'}`);
      resetTransfer();
      loadGlobal();
      loadBranch();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to transfer', true);
    } finally {
      setActionLoading(false);
    }
  }

  // ── Price cell renderer ────────────────────────────────────────────────────────

  function renderPrice(product: ProductWithPrice) {
    if (product.priceLoading) {
      return <span className={styles.priceLoading}>…</span>;
    }
    const pd = product.priceData;
    if (!pd || !pd.effectiveAmount) {
      return <span className={styles.priceUnset}>Not set</span>;
    }
    return (
      <span className={styles.priceCell}>
        <span className={styles.priceAmount}>
          KES {Number(pd.effectiveAmount).toLocaleString()}
        </span>
        {pd.isInherited ? (
          <span className={styles.inheritedBadge} title={`Inherited from ${pd.primaryBranchId}`}>
            ↑ ref
          </span>
        ) : (
          <span className={styles.ownBadge}>own</span>
        )}
      </span>
    );
  }

  // ─── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className={styles.root}>

      {/* ── Header ── */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Inventory</h1>
          <p className={styles.subtitle}>
            {isSuperAdmin
              ? 'Global warehouse · All branches'
              : isPrimaryBranch
              ? `${branchId} · Reference branch`
              : `Branch: ${branchId}`}
          </p>
        </div>

        <div className={styles.tabs}>
          {(['global', 'branch', 'products'] as const).map((t) => (
            <button
              key={t}
              className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
              onClick={() => setTab(t)}
            >
              {t === 'global' ? 'Global stock' : t === 'branch' ? 'My branch' : 'Products & prices'}
            </button>
          ))}
        </div>
      </div>

      {/* ── Flash messages ── */}
      {error && <div className={styles.flashError}>{error}</div>}
      {success && <div className={styles.flashSuccess}>{success}</div>}

      {/* ─────────────────────────────────────────── */}
      {/* GLOBAL STOCK TAB                            */}
      {/* ─────────────────────────────────────────── */}

      {tab === 'global' && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionCount}>{globalTotal} products tracked</span>
            <button className={styles.refreshBtn} onClick={loadGlobal}>↻ Refresh</button>
          </div>

          {loadingGlobal ? (
            <div className={styles.empty}>Loading…</div>
          ) : globalItems.length === 0 ? (
            <div className={styles.empty}>No global inventory yet. Add products first.</div>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th className={styles.right}>Available</th>
                    <th className={styles.right}>Reserved</th>
                    <th className={styles.right}>Damaged</th>
                    <th className={styles.right}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {globalItems.map((item) => (
                    <React.Fragment key={item.id}>
                      <tr className={addStockFor?.id === item.id || transferFor?.id === item.id ? styles.rowHighlight : ''}>
                        <td className={styles.productName}>{item.product.name}</td>
                        <td className={styles.sku}>{item.product.sku}</td>
                        <td className={`${styles.right} ${item.totalAvailable < 10 ? styles.lowStock : ''}`}>
                          {item.totalAvailable.toLocaleString()}
                        </td>
                        <td className={styles.right}>{item.totalReserved.toLocaleString()}</td>
                        <td className={styles.right}>{item.totalDamaged.toLocaleString()}</td>
                        <td className={styles.right}>
                          <div className={styles.rowActions}>
                            <button
                              className={`${styles.addStockBtn} ${addStockFor?.id === item.id ? styles.btnActive : ''}`}
                              onClick={() => { resetTransfer(); setAddStockFor(addStockFor?.id === item.id ? null : item); }}
                            >
                              + Stock
                            </button>
                            <button
                              className={`${styles.transferBtn} ${transferFor?.id === item.id ? styles.btnActive : ''}`}
                              onClick={() => { resetAddStock(); setTransferFor(transferFor?.id === item.id ? null : item); }}
                            >
                              Transfer
                            </button>
                          </div>
                        </td>
                      </tr>

                      {addStockFor?.id === item.id && (
                        <tr className={styles.inlineRow}>
                          <td colSpan={6}>
                            <div className={styles.inlinePanel}>
                              <p className={styles.inlinePanelTitle}>
                                Add stock — <strong>{item.product.name}</strong>
                              </p>
                              <div className={styles.inlineRow2}>
                                <input className={styles.inlineInput} type="number" placeholder="Quantity" min={1} value={addStockQty} onChange={(e) => setAddStockQty(e.target.value)} autoFocus />
                                <input className={styles.inlineInput} placeholder="Reason (optional)" value={addStockReason} onChange={(e) => setAddStockReason(e.target.value)} />
                                <button className={styles.inlineConfirmBtn} onClick={handleAddStock} disabled={actionLoading || !addStockQty}>{actionLoading ? '…' : 'Confirm'}</button>
                                <button className={styles.inlineCancelBtn} onClick={resetAddStock}>Cancel</button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}

                      {transferFor?.id === item.id && (
                        <tr className={styles.inlineRow}>
                          <td colSpan={6}>
                            <div className={styles.inlinePanel}>
                              <p className={styles.inlinePanelTitle}>
                                Transfer — <strong>{item.product.name}</strong>{' '}
                                <span className={styles.availableHint}>({item.totalAvailable} available)</span>
                              </p>
                              <div className={styles.inlineRow2}>
                                <input className={styles.inlineInput} type="number" placeholder="Quantity" min={1} value={transferQty} onChange={(e) => setTransferQty(e.target.value)} autoFocus />
                                {isSuperAdmin && (
                                  <input className={styles.inlineInput} placeholder="Destination branch ID" value={transferBranch} onChange={(e) => setTransferBranch(e.target.value)} />
                                )}
                                <input className={styles.inlineInput} placeholder="Reason (optional)" value={transferReason} onChange={(e) => setTransferReason(e.target.value)} />
                                <button className={styles.inlineConfirmBtn} onClick={handleTransfer} disabled={actionLoading || !transferQty || (isSuperAdmin && !transferBranch)}>{actionLoading ? '…' : 'Transfer'}</button>
                                <button className={styles.inlineCancelBtn} onClick={resetTransfer}>Cancel</button>
                              </div>
                              {!isSuperAdmin && <p className={styles.inlineHint}>Stock will be transferred to your branch ({branchId})</p>}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────── */}
      {/* BRANCH STOCK TAB                            */}
      {/* ─────────────────────────────────────────── */}

      {tab === 'branch' && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionCount}>Stock at {branchId}</span>
            <button className={styles.refreshBtn} onClick={loadBranch}>↻ Refresh</button>
          </div>

          {loadingBranch ? (
            <div className={styles.empty}>Loading…</div>
          ) : branchItems.length === 0 ? (
            <div className={styles.empty}>No stock at this branch yet. Request a transfer from global stock.</div>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th className={styles.right}>Available</th>
                    <th className={styles.right}>Reserved</th>
                    <th className={styles.right}>Free</th>
                  </tr>
                </thead>
                <tbody>
                  {branchItems.map((item) => {
                    const free = item.availableQuantity - item.reservedQuantity;
                    return (
                      <tr key={item.id}>
                        <td className={styles.productName}>{item.product?.name ?? item.productId}</td>
                        <td className={styles.sku}>{item.product?.sku ?? '—'}</td>
                        <td className={styles.right}>{item.availableQuantity.toLocaleString()}</td>
                        <td className={styles.right}>{item.reservedQuantity.toLocaleString()}</td>
                        <td className={`${styles.right} ${free < 5 ? styles.lowStock : ''}`}>{free.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────── */}
      {/* PRODUCTS & PRICES TAB                       */}
      {/* ─────────────────────────────────────────── */}

      {tab === 'products' && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <div className={styles.filterRow}>
              {(['ACTIVE', 'DISCONTINUED', 'ALL'] as const).map((f) => (
                <button
                  key={f}
                  className={`${styles.filterBtn} ${productFilter === f ? styles.filterBtnActive : ''}`}
                  onClick={() => setProductFilter(f)}
                >
                  {f === 'ALL' ? 'All' : f.charAt(0) + f.slice(1).toLowerCase()}
                </button>
              ))}
              <span className={styles.sectionCount}>{productsTotal} products</span>
            </div>
            <div className={styles.headerActions}>
              <button className={styles.refreshBtn} onClick={loadProducts}>↻</button>
              {isSuperAdmin && (
                <button className={styles.addProductBtn} onClick={() => setShowAddProduct((v) => !v)}>
                  + Add product
                </button>
              )}
            </div>
          </div>

          {/* ── Price legend ── */}
          <div className={styles.priceLegend}>
            <span className={styles.legendItem}>
              <span className={styles.ownBadge}>own</span> Your branch price
            </span>
            <span className={styles.legendItem}>
              <span className={styles.inheritedBadge}>↑ ref</span> From {primaryBranchId || 'primary branch'}
            </span>
            <span className={styles.legendItem}>
              <span className={styles.priceUnset}>Not set</span> No price yet
            </span>
            {isPrimaryBranch && (
              <span className={styles.legendPrimary}>
                ★ You are the reference branch — your prices are the default for all other branches
              </span>
            )}
          </div>

          {/* ── Add product form ── */}
          {showAddProduct && isSuperAdmin && (
            <div className={styles.addProductForm}>
              <p className={styles.inlinePanelTitle}>New product</p>
              <div className={styles.inlineRow2}>
                <input
                  className={styles.inlineInput}
                  placeholder="SKU e.g. TN190"
                  value={newProduct.sku}
                  onChange={(e) => setNewProduct((p) => ({ ...p, sku: e.target.value.toUpperCase() }))}
                  autoFocus
                />
                <input
                  className={styles.inlineInput}
                  placeholder="Name e.g. Nike TN 190"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct((p) => ({ ...p, name: e.target.value }))}
                />
                <input
                  className={styles.inlineInput}
                  placeholder="Description (optional)"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct((p) => ({ ...p, description: e.target.value }))}
                />
                <input
                  className={`${styles.inlineInput} ${styles.inlineInputPrice}`}
                  type="number"
                  placeholder="Wholesale KES"
                  min={0}
                  value={newProduct.wholesalePrice}
                  onChange={(e) => setNewProduct((p) => ({ ...p, wholesalePrice: e.target.value }))}
                />
                <button className={styles.inlineConfirmBtn} onClick={handleCreateProduct} disabled={actionLoading}>
                  {actionLoading ? '…' : 'Create'}
                </button>
                <button className={styles.inlineCancelBtn} onClick={() => setShowAddProduct(false)}>
                  Cancel
                </button>
              </div>
              <p className={styles.inlineHint}>
                Price will be set for <strong>{branchId}</strong>.
                {isPrimaryBranch && ' As the reference branch, this price becomes the default for all branches.'}
              </p>
            </div>
          )}

          {loadingProducts ? (
            <div className={styles.empty}>Loading…</div>
          ) : products.length === 0 ? (
            <div className={styles.empty}>No products found.</div>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Name</th>
                    <th className={styles.right}>Wholesale price</th>
                    <th className={styles.right}>In stock</th>
                    <th>Status</th>
                    <th className={styles.right}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <React.Fragment key={product.id}>
                      <tr className={editingPriceFor === product.id ? styles.rowHighlight : ''}>

                        {/* SKU */}
                        <td className={styles.sku}>{product.sku}</td>

                        {/* Name */}
                        <td className={styles.productName}>
                          {editingProduct?.id === product.id ? (
                            <input
                              className={styles.inlineEditInput}
                              value={editingProduct.name}
                              onChange={(e) => setEditingProduct((p) => p ? { ...p, name: e.target.value } : p)}
                              autoFocus
                            />
                          ) : product.name}
                        </td>

                        {/* Wholesale price with badge */}
                        <td className={styles.right}>{renderPrice(product)}</td>

                        {/* Stock */}
                        <td className={`${styles.right} ${(product.globalInventory?.totalAvailable ?? 0) < 10 ? styles.lowStock : ''}`}>
                          {product.globalInventory?.totalAvailable.toLocaleString() ?? '—'}
                        </td>

                        {/* Status */}
                        <td>
                          <span className={`${styles.statusDot} ${product.status === 'ACTIVE' ? styles.statusActive : styles.statusDiscontinued}`}>
                            {product.status === 'ACTIVE' ? 'Active' : 'Discontinued'}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className={styles.right}>
                          <div className={styles.rowActions}>
                            {editingProduct?.id === product.id ? (
                              <>
                                <button className={styles.saveBtn} onClick={handleUpdateProduct} disabled={actionLoading}>
                                  {actionLoading ? '…' : 'Save'}
                                </button>
                                <button className={styles.inlineCancelBtn} onClick={() => setEditingProduct(null)}>
                                  Cancel
                                </button>
                              </>
                            ) : (
                              <>
                                {/* Set / update price — available to all branch admins */}
                                <button
                                  className={`${styles.priceBtn} ${editingPriceFor === product.id ? styles.btnActive : ''}`}
                                  onClick={() => editingPriceFor === product.id ? closePriceEdit() : openPriceEdit(product)}
                                >
                                  {product.priceData?.own ? '✎ Price' : '+ Price'}
                                </button>

                                {/* Edit name/description — SUPER_ADMIN only */}
                                {isSuperAdmin && (
                                  <button className={styles.editBtn} onClick={() => { setEditingProduct(product); closePriceEdit(); }}>
                                    Edit
                                  </button>
                                )}

                                {/* Discontinue / Reactivate — SUPER_ADMIN only */}
                                {isSuperAdmin && (
                                  product.status === 'ACTIVE' ? (
                                    <button className={styles.discontinueBtn} onClick={() => handleDiscontinue(product)} disabled={actionLoading}>
                                      Discontinue
                                    </button>
                                  ) : (
                                    <button className={styles.reactivateBtn} onClick={() => handleReactivate(product)} disabled={actionLoading}>
                                      Reactivate
                                    </button>
                                  )
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      </tr>

                      {/* ── Inline price editor ── */}
                      {editingPriceFor === product.id && (
                        <tr className={styles.inlineRow}>
                          <td colSpan={6}>
                            <div className={styles.inlinePanel}>
                              <p className={styles.inlinePanelTitle}>
                                {product.priceData?.own
                                  ? <><strong>Update</strong> wholesale price — {product.name}</>
                                  : <><strong>Set</strong> wholesale price — {product.name}</>}
                                {product.priceData?.isInherited && (
                                  <span className={styles.inheritedNote}>
                                    {' '}· currently inherited from {product.priceData.primaryBranchId} at KES {Number(product.priceData.effectiveAmount).toLocaleString()}
                                  </span>
                                )}
                              </p>
                              <div className={styles.inlineRow2}>
                                <input
                                  className={`${styles.inlineInput} ${styles.inlineInputPrice}`}
                                  type="number"
                                  placeholder="Amount (KES)"
                                  min={0}
                                  value={editingPriceVal}
                                  onChange={(e) => setEditingPriceVal(e.target.value)}
                                  autoFocus
                                />
                                <input
                                  className={styles.inlineInput}
                                  placeholder="Reason (optional)"
                                  value={editingPriceReason}
                                  onChange={(e) => setEditingPriceReason(e.target.value)}
                                />
                                <button
                                  className={styles.inlineConfirmBtn}
                                  onClick={() => handleSavePrice(product)}
                                  disabled={actionLoading || !editingPriceVal}
                                >
                                  {actionLoading ? '…' : 'Save price'}
                                </button>
                                <button className={styles.inlineCancelBtn} onClick={closePriceEdit}>
                                  Cancel
                                </button>
                              </div>
                              <p className={styles.inlineHint}>
                                Sets the <strong>wholesale price</strong> for <strong>{branchId}</strong> only.
                                {isPrimaryBranch
                                  ? ' As the reference branch, branches without their own price will use this.'
                                  : ` Other branches are unaffected.`}
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
});

InventoryPanel.displayName = 'InventoryPanel';
