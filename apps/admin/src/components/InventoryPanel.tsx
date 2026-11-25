'use client';

import { useFeaturesStore } from '../store/features.store';
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useState,
} from 'react';

import {
  addGlobalStock,
  createPackagingUnit,
  createProduct,
  createSizeGroup,
  deletePackagingUnit,
  discontinueProduct,
  fetchGlobalInventory,
  fetchPackagingUnits,
  fetchProducts,
  fetchShelfStock,
  crackOpenUnits,
  fetchBackStoreStock,
  fetchWarehousePackagedStock,
  listSizeGroups,
  reactivateProduct,
  receiveWarehouseStock,
  transferPackagedUnits,
  transferToBranch,
  updateProduct,
  uploadProductImage,
  deleteProductImage,
  updateSizeGroup,
  updateSizeGroupPrice,
  type GlobalInventoryItem,
  type GlobalInventoryVariant,
  type PackagingUnit,
  type Product,
  type ProductSizeGroup,
  type ProductVariant,
  type ShelfStockItem,
  type ShelfStockGroup,
  type WarehousePackagedStockProduct,
  fetchPriceRecommendation,
} from '../services/api';

import { useAdminAuthStore } from '../store/auth.store';
import styles from './InventoryPanel.module.css';

// ─── Types ────────────────────────────────────────────────────────────────────

type InventoryTab = 'global' | 'branch' | 'backstore' | 'products';

// Products use ProductVariant.wholesalePrice/retailPrice directly — no separate pricing service needed.
type ProductWithPrice = Product;

export interface InventoryPanelHandle {
  refreshGlobal: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export const InventoryPanel = forwardRef<InventoryPanelHandle>((_, ref) => {
  const { role, branchId } = useAdminAuthStore();
  const isSuperAdmin = role === 'SUPER_ADMIN' || role === 'BRANCH_ADMIN';

  const [tab, setTab] = useState<InventoryTab>('global');

  // ── Products state ──────────────────────────────────────────────────────
  const [products, setProducts] = useState<ProductWithPrice[]>([]);
  const [productsTotal, setProductsTotal] = useState(0);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [productFilter, setProductFilter] = useState<'ACTIVE' | 'DISCONTINUED' | 'ALL'>('ACTIVE');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    sku: '', name: '', description: '',
    wholesalePrice: '', retailPrice: '', sizeRunMin: '', sizeRunMax: '',
    artNumber: '', design: '', colours: '', images: '',
  });
  const [editingProduct, setEditingProduct] = useState<ProductWithPrice | null>(null);
  const [uploadingProductImage, setUploadingProductImage] = useState(false);
  // Price editing — per size group
  const [editingPriceFor, setEditingPriceFor] = useState<string | null>(null); // sizeGroup.id
  const [editingWholesaleVal, setEditingWholesaleVal] = useState('');
  const [editingRetailVal, setEditingRetailVal] = useState('');
  // Pairing rule editing — per size group
  const [editingPairingFor, setEditingPairingFor] = useState<string | null>(null); // sizeGroup.id
  const [editingPairingRuleApplies, setEditingPairingRuleApplies] = useState(false);
  const [editingPairingLeniencyEnabled, setEditingPairingLeniencyEnabled] = useState(false);
  const [editingLeniencyScope, setEditingLeniencyScope] = useState<'PER_MIRROR_PAIR' | 'WHOLE_RUN'>('PER_MIRROR_PAIR');
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);
  const [addingSizeGroup, setAddingSizeGroup] = useState<string | null>(null);
  const [newSizeGroup, setNewSizeGroup] = useState({
    name: '', sizeRunMin: '', sizeRunMax: '', wholesalePrice: '', retailPrice: '',
    pairingRuleApplies: false,
  });

  // ── Packaging state ────────────────────────────────────────────────────
  const [packagingByGroup, setPackagingByGroup] = useState<Record<string, PackagingUnit[]>>({});
  const [addingPackagingFor, setAddingPackagingFor] = useState<string | null>(null); // sizeGroupId
  const [newPackaging, setNewPackaging] = useState({
    unitType: 'SACK' as PackagingUnit['unitType'],
    name: '',
    countOfChild: '',
    containsUnitId: '',
  });

  // ── Global inventory state ──────────────────────────────────────────────
  const [globalItems, setGlobalItems] = useState<GlobalInventoryItem[]>([]);
  const [globalTotal, setGlobalTotal] = useState(0);
  const [loadingGlobal, setLoadingGlobal] = useState(false);
  const [warehousePackaged, setWarehousePackaged] = useState<WarehousePackagedStockProduct[]>([]);
  const [loadingPackaged, setLoadingPackaged] = useState(false);
  const [receivingFor, setReceivingFor] = useState<{ productId: string; groupId: string; groupName: string; productName: string } | null>(null);
  const [transferPackagedFor, setTransferPackagedFor] = useState<{ productId: string; groupId: string; groupName: string; productName: string; packagingUnitId: string; unitName: string; available: number } | null>(null);
  const [transferPackagedForm, setTransferPackagedForm] = useState({ unitCount: '', destinationBranchId: '', reason: '' });
  const isFeatureOn = useFeaturesStore((st) => st.isOn);
  const [receiveForm, setReceiveForm] = useState({ packagingUnitId: '', unitCount: '', supplierRef: '', notes: '', destinationBranchId: '' });
  const [showReceiveNew, setShowReceiveNew] = useState(false);
  const [receiveNewForm, setReceiveNewForm] = useState({ productId: '', sizeGroupId: '', packagingUnitId: '', unitCount: '', supplierRef: '', notes: '', destinationBranchId: '' });
  const [receiveNewPackaging, setReceiveNewPackaging] = useState<PackagingUnit[]>([]);
  const [addStockFor, setAddStockFor] = useState<GlobalInventoryVariant & { productName: string } | null>(null);
  const [addStockQty, setAddStockQty] = useState('');
  const [addStockReason, setAddStockReason] = useState('');
  const [transferFor, setTransferFor] = useState<GlobalInventoryVariant & { productName: string } | null>(null);
  const [transferQty, setTransferQty] = useState('');
  const [transferBranch, setTransferBranch] = useState('');
  const [transferReason, setTransferReason] = useState('');

  // ── Back store state ────────────────────────────────────────────────────
  const [backStoreItems, setBackStoreItems] = useState<any[]>([]);
  const [loadingBackStore, setLoadingBackStore] = useState(false);
  const [crackingFor, setCrackingFor] = useState<{ stockId: string; unitName: string; available: number; pairsPerUnit: number; productName: string; groupName: string; productId: string; groupId: string } | null>(null);
  const [crackQty, setCrackQty] = useState('');
  // Per-size override ("lopsided sack"): when customSplit is on, the operator
  // types exact pair counts per size instead of the default even split.
  const [customSplit, setCustomSplit] = useState(false);
  const [splitVariants, setSplitVariants] = useState<ProductVariant[] | null>(null);
  const [splitPairs, setSplitPairs] = useState<Record<string, string>>({});

  // ── Branch shelf state ──────────────────────────────────────────────────
  const [shelfItems, setShelfItems] = useState<ShelfStockItem[]>([]);
  const [loadingShelf, setLoadingShelf] = useState(false);

  // ── UI state ────────────────────────────────────────────────────────────
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function flash(msg: string, isError = false) {
    if (isError) { setError(msg); setTimeout(() => setError(''), 4000); }
    else { setSuccess(msg); setTimeout(() => setSuccess(''), 3000); }
  }

  // ── Bootstrap ──────────────────────────────────────────────────────────

  // ── Loaders ────────────────────────────────────────────────────────────

  const loadProducts = useCallback(async () => {
    if (!branchId) return;
    setLoadingProducts(true);
    try {
      const result = await fetchProducts({
        status: productFilter === 'ALL' ? undefined : productFilter,
      });
      setProducts(result.products);
      setProductsTotal(result.total);
    } catch {
      flash('Failed to load products', true);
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

  const loadPackaged = useCallback(async () => {
    setLoadingPackaged(true);
    try {
      const items = await fetchWarehousePackagedStock();
      setWarehousePackaged(items);
    } catch {
      flash('Failed to load warehouse stock', true);
    } finally {
      setLoadingPackaged(false);
    }
  }, []);

  const loadShelf = useCallback(async () => {
    if (!branchId) return;
    setLoadingShelf(true);
    try {
      const items = await fetchShelfStock(branchId);
      setShelfItems(items);
    } catch {
      flash('Failed to load shelf stock', true);
    } finally {
      setLoadingShelf(false);
    }
  }, [branchId]);

  const loadBackStore = useCallback(async () => {
    if (!branchId) return;
    setLoadingBackStore(true);
    try {
      const items = await fetchBackStoreStock(branchId);
      setBackStoreItems(items);
    } catch {
      flash('Failed to load back store stock', true);
    } finally {
      setLoadingBackStore(false);
    }
  }, [branchId]);

  useImperativeHandle(ref, () => ({ refreshGlobal: loadGlobal }), [loadGlobal]);

  // Group flat shelf stock items by product → size group for display.
  function groupShelfStock(items: ShelfStockItem[]): ShelfStockGroup[] {
    const byProduct = new Map<string, ShelfStockGroup>();
    for (const item of items) {
      const pid = item.variant.product.id;
      if (!byProduct.has(pid)) {
        byProduct.set(pid, {
          productId: pid,
          productName: item.variant.product.name,
          totalPairs: 0,
          totalReserved: 0,
          sizeGroups: [],
        });
      }
      const prod = byProduct.get(pid)!;
      prod.totalPairs += item.pairCount;
      prod.totalReserved += item.reservedPairs;

      const gid = item.variant.sizeGroupId ?? 'default';
      const gname = item.variant.sizeGroup?.name ?? 'Default';
      let group = prod.sizeGroups.find((g) => g.groupId === gid);
      if (!group) {
        group = { groupId: gid, groupName: gname, variants: [], totalPairs: 0, totalReserved: 0 };
        prod.sizeGroups.push(group);
      }
      group.variants.push(item);
      group.totalPairs += item.pairCount;
      group.totalReserved += item.reservedPairs;
    }
    return Array.from(byProduct.values());
  }

  useEffect(() => {
    if (tab === 'products') loadProducts();
    if (tab === 'global') { loadGlobal(); loadPackaged(); loadProducts(); }
    if (tab === 'branch') loadShelf();
    if (tab === 'backstore') loadBackStore();
  }, [tab, loadProducts, loadGlobal, loadShelf]);

  useEffect(() => {
    if (tab === 'products') loadProducts();
  }, [productFilter]);

  // ── Product actions ────────────────────────────────────────────────────

  async function handleCreateProduct() {
    if (!newProduct.sku || !newProduct.name || !newProduct.wholesalePrice || !newProduct.retailPrice) {
      flash('SKU, name, wholesale price, and retail price are required', true);
      return;
    }
    setActionLoading(true);
    try {
      await createProduct({
        sku: newProduct.sku,
        name: newProduct.name,
        description: newProduct.description || undefined,
        wholesalePrice: parseFloat(newProduct.wholesalePrice),
        retailPrice: parseFloat(newProduct.retailPrice),
        sizeRunMin: newProduct.sizeRunMin ? parseInt(newProduct.sizeRunMin, 10) : undefined,
        sizeRunMax: newProduct.sizeRunMax ? parseInt(newProduct.sizeRunMax, 10) : undefined,
        artNumber: newProduct.artNumber.trim() || undefined,
        design: newProduct.design.trim() || undefined,
        colours: newProduct.colours.trim() || undefined,
        images: newProduct.images.trim() || undefined,
      });
      setShowAddProduct(false);
      setNewProduct({ sku: '', name: '', description: '', wholesalePrice: '', retailPrice: '', sizeRunMin: '', sizeRunMax: '', artNumber: '', design: '', colours: '', images: '' });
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
        description: editingProduct.description ?? null,
        artNumber: editingProduct.artNumber ?? null,
        design: editingProduct.design ?? null,
        colours: editingProduct.colours ?? null,
        images: editingProduct.images ?? null,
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

  async function handleUploadProductImage(productId: string, file?: File, replaceImageId?: string) {
    if (!file) return;
    setUploadingProductImage(true);
    try {
      const uploaded = await uploadProductImage(productId, file, replaceImageId);
      setEditingProduct((current) => {
        if (current?.id !== productId) return current;
        const currentImages = (current.images || '').split(',').map((url) => url.trim()).filter(Boolean);
        const marker = replaceImageId ? `/${productId}/${replaceImageId}/` : null;
        const nextImages = marker && currentImages.some((url) => url.includes(marker))
          ? currentImages.map((url) => url.includes(marker) ? uploaded.medium : url)
          : [...currentImages, uploaded.medium];
        return { ...current, images: nextImages.join(',') };
      });
      flash('Image uploaded and optimized');
      loadProducts();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Image upload failed', true);
    } finally {
      setUploadingProductImage(false);
    }
  }

  async function handleDeleteProductImage(productId: string, imageId: string, imageUrl: string) {
    setUploadingProductImage(true);
    try {
      await deleteProductImage(productId, imageId);
      setEditingProduct((current) => current?.id === productId
        ? { ...current, images: (current.images || '').split(',').map((url) => url.trim()).filter((url) => url && url !== imageUrl).join(',') || null }
        : current);
      flash('Image removed');
      loadProducts();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Could not remove image', true);
    } finally {
      setUploadingProductImage(false);
    }
  }

  async function handleDiscontinue(product: ProductWithPrice) {
    if (!confirm(`Discontinue "${product.name}"?`)) return;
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

  async function handleCreateSizeGroup(productId: string) {
    const { name, sizeRunMin, sizeRunMax, wholesalePrice, retailPrice, pairingRuleApplies } = newSizeGroup;
    if (!name || !sizeRunMin || !sizeRunMax || !wholesalePrice || !retailPrice) {
      flash('All size group fields are required', true); return;
    }
    setActionLoading(true);
    try {
      await createSizeGroup(productId, {
        name,
        sizeRunMin: parseInt(sizeRunMin, 10),
        sizeRunMax: parseInt(sizeRunMax, 10),
        wholesalePrice: parseFloat(wholesalePrice),
        retailPrice: parseFloat(retailPrice),
        pairingRuleApplies,
      });
      setAddingSizeGroup(null);
      setNewSizeGroup({ name: '', sizeRunMin: '', sizeRunMax: '', wholesalePrice: '', retailPrice: '', pairingRuleApplies: false });
      flash('Size group created — variants generated');
      loadProducts();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to create size group', true);
    } finally {
      setActionLoading(false);
    }
  }

  // ── Packaging actions ─────────────────────────────────────────────────

  async function loadPackagingForGroup(productId: string, groupId: string) {
    try {
      const units = await fetchPackagingUnits(productId, groupId);
      setPackagingByGroup((prev) => ({ ...prev, [groupId]: units }));
    } catch {
      flash('Failed to load packaging config', true);
    }
  }

  async function handleCreatePackagingUnit(productId: string, sizeGroupId: string) {
    const { unitType, name, countOfChild, containsUnitId } = newPackaging;
    if (!name || !countOfChild) {
      flash('Name and count are required', true); return;
    }
    setActionLoading(true);
    try {
      await createPackagingUnit({
        productId,
        sizeGroupId,
        unitType,
        name,
        countOfChild: parseInt(countOfChild, 10),
        containsUnitId: containsUnitId || undefined,
      });
      setNewPackaging({ unitType: 'SACK', name: '', countOfChild: '', containsUnitId: '' });
      setAddingPackagingFor(null);
      flash('Packaging unit created');
      loadPackagingForGroup(productId, sizeGroupId);
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to create packaging unit', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDeletePackagingUnit(productId: string, groupId: string, unitId: string) {
    if (!confirm('Delete this packaging unit?')) return;
    setActionLoading(true);
    try {
      await deletePackagingUnit(unitId);
      flash('Packaging unit deleted');
      loadPackagingForGroup(productId, groupId);
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to delete', true);
    } finally {
      setActionLoading(false);
    }
  }

  // ── Price actions ──────────────────────────────────────────────────────

  // One-tap AI suggestion (advisory): fills the target retail field from the
  // entered wholesale price via GET /pricing/recommend. The admin can still
  // type any price — the suggestion is a starting point, never a lock.
  async function applySuggestedRetail(wholesale: string, apply: (retail: number) => void) {
    const w = parseFloat(wholesale);
    if (!w || w <= 0) { flash('Enter a wholesale price first', true); return; }
    try {
      const rec = await fetchPriceRecommendation(w);
      apply(rec.suggestedRetail);
      flash(`Suggested retail KES ${rec.suggestedRetail.toLocaleString()} applied (×${rec.multiplier}) — adjust freely`);
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Could not fetch a suggestion', true);
    }
  }


  function openGroupPriceEdit(group: ProductSizeGroup) {
    // Use the first variant's prices as the current group prices.
    const wholesale = group.variants[0]?.wholesalePrice;
    const retail = group.variants[0]?.retailPrice;
    setEditingPriceFor(group.id);
    setEditingWholesaleVal(wholesale ? String(Math.round(Number(wholesale))) : '');
    setEditingRetailVal(retail ? String(Math.round(Number(retail))) : '');
  }

  function closePriceEdit() {
    setEditingPriceFor(null);
    setEditingWholesaleVal('');
    setEditingRetailVal('');
  }

  async function handleSaveGroupPrice(group: ProductSizeGroup) {
    const wholesalePrice = parseFloat(editingWholesaleVal);
    const retailPrice = parseFloat(editingRetailVal);
    if (!wholesalePrice || wholesalePrice < 0 || !retailPrice || retailPrice < 0) {
      flash('Enter valid wholesale and retail prices', true); return;
    }
    setActionLoading(true);
    try {
      await updateSizeGroupPrice(group, { wholesalePrice, retailPrice });
      flash(`Prices updated for ${group.name} — all ${group.variants.length} sizes`);
      closePriceEdit();
      loadProducts();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to update price', true);
    } finally {
      setActionLoading(false);
    }
  }

  // ── Pairing rule actions ───────────────────────────────────────────────

  function openPairingEdit(group: ProductSizeGroup) {
    setEditingPairingFor(group.id);
    setEditingPairingRuleApplies(group.pairingRuleApplies);
    setEditingPairingLeniencyEnabled(group.pairingLeniencyEnabled);
    setEditingLeniencyScope(group.leniencyScope);
  }

  function closePairingEdit() {
    setEditingPairingFor(null);
  }

  async function handleSavePairing(group: ProductSizeGroup) {
    setActionLoading(true);
    try {
      await updateSizeGroup(group.id, {
        pairingRuleApplies: editingPairingRuleApplies,
        pairingLeniencyEnabled: editingPairingLeniencyEnabled,
        leniencyScope: editingLeniencyScope,
      });
      flash(`Pairing settings updated for ${group.name}`);
      closePairingEdit();
      loadProducts();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to update pairing settings', true);
    } finally {
      setActionLoading(false);
    }
  }

  // ── Stock actions ──────────────────────────────────────────────────────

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
      await addGlobalStock(addStockFor.variantId, {
        quantity: qty,
        reason: addStockReason || undefined,
      });
      flash(`Added ${qty} pairs to warehouse stock`);
      resetAddStock();
      loadGlobal();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to add stock', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleReceive() {
    if (!receivingFor || !receiveForm.packagingUnitId || !receiveForm.unitCount) {
      flash('Select a packaging unit and enter a quantity', true); return;
    }
    const qty = parseInt(receiveForm.unitCount, 10);
    if (!qty || qty < 1) { flash('Enter a valid quantity', true); return; }
    setActionLoading(true);
    try {
      await receiveWarehouseStock({
        productId: receivingFor.productId,
        sizeGroupId: receivingFor.groupId,
        packagingUnitId: receiveForm.packagingUnitId,
        unitCount: qty,
        supplierRef: receiveForm.supplierRef || undefined,
        notes: receiveForm.notes || undefined,
        destinationBranchId: receiveForm.destinationBranchId || undefined,
      });
      flash(receiveForm.destinationBranchId
        ? `Received ${qty} ${receiveForm.packagingUnitId} of ${receivingFor.productName} (${receivingFor.groupName}) — direct to ${receiveForm.destinationBranchId} back store (skipped warehouse)`
        : `Received ${qty} ${receiveForm.packagingUnitId} of ${receivingFor.productName} (${receivingFor.groupName})`);
      if (receiveForm.destinationBranchId && receiveForm.destinationBranchId === branchId) loadBackStore();
      setReceivingFor(null);
      setReceiveForm({ packagingUnitId: '', unitCount: '', supplierRef: '', notes: '', destinationBranchId: '' });
      loadPackaged();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to receive stock', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleCrackOpen() {
    if (!crackingFor || !crackQty) { flash('Enter quantity', true); return; }
    const qty = parseInt(crackQty, 10);
    if (!qty || qty < 1) { flash('Enter a valid quantity', true); return; }
    if (qty > crackingFor.available) { flash(`Only ${crackingFor.available} available`, true); return; }

    let sizeBreakdown: { variantId: string; pairs: number }[] | undefined;
    if (customSplit) {
      if (!splitVariants) { flash('Size list still loading — try again', true); return; }
      const entries = splitVariants.map((v) => ({ variantId: v.id, pairs: parseInt(splitPairs[v.id] ?? '', 10) }));
      for (const e of entries) {
        if (!Number.isInteger(e.pairs) || e.pairs < 0) {
          flash('Every size needs a whole number ≥ 0', true); return;
        }
      }
      const sum = entries.reduce((acc, e) => acc + e.pairs, 0);
      const expected = qty * crackingFor.pairsPerUnit;
      if (sum !== expected) {
        flash(`Custom split sums to ${sum} pairs, expected ${expected} (${qty} × ${crackingFor.pairsPerUnit})`, true); return;
      }
      sizeBreakdown = entries;
    }
    setActionLoading(true);
    try {
      const result = await crackOpenUnits(branchId ?? '', {
        stockId: crackingFor.stockId,
        unitsToCrack: qty,
        sizeBreakdown,
      });
      flash(`Cracked open ${qty} ${crackingFor.unitName} → ${result.pairsAdded} pairs added to shelf`);
      setCrackingFor(null);
      setCrackQty('');
      setCustomSplit(false);
      setSplitVariants(null);
      setSplitPairs({});
      loadBackStore();
      loadShelf();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to crack open', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleTransferPackaged() {
    if (!transferPackagedFor || !transferPackagedForm.unitCount || !transferPackagedForm.destinationBranchId) {
      flash('Enter quantity and destination branch', true); return;
    }
    const qty = parseInt(transferPackagedForm.unitCount, 10);
    if (!qty || qty < 1) { flash('Enter a valid quantity', true); return; }
    if (qty > transferPackagedFor.available) {
      flash(`Only ${transferPackagedFor.available} available`, true); return;
    }
    setActionLoading(true);
    try {
      await transferPackagedUnits({
        productId: transferPackagedFor.productId,
        sizeGroupId: transferPackagedFor.groupId,
        packagingUnitId: transferPackagedFor.packagingUnitId,
        unitCount: qty,
        destinationBranchId: transferPackagedForm.destinationBranchId,
        reason: transferPackagedForm.reason || undefined,
      });
      flash(`Transferred ${qty} ${transferPackagedFor.unitName} to ${transferPackagedForm.destinationBranchId}`);
      setTransferPackagedFor(null);
      setTransferPackagedForm({ unitCount: '', destinationBranchId: '', reason: '' });
      loadPackaged();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to transfer', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleReceiveNew() {
    const { productId, sizeGroupId, packagingUnitId, unitCount, supplierRef, notes } = receiveNewForm;
    if (!productId || !sizeGroupId || !packagingUnitId || !unitCount) {
      flash('All fields required', true); return;
    }
    const qty = parseInt(unitCount, 10);
    if (!qty || qty < 1) { flash('Enter a valid quantity', true); return; }
    setActionLoading(true);
    try {
      await receiveWarehouseStock({ productId, sizeGroupId, packagingUnitId, unitCount: qty, supplierRef: supplierRef || undefined, notes: notes || undefined, destinationBranchId: receiveNewForm.destinationBranchId || undefined });
      flash(receiveNewForm.destinationBranchId
        ? `Stock received — direct to ${receiveNewForm.destinationBranchId} back store (skipped warehouse)`
        : `Stock received successfully`);
      if (receiveNewForm.destinationBranchId && receiveNewForm.destinationBranchId === branchId) loadBackStore();
      setShowReceiveNew(false);
      setReceiveNewForm({ productId: '', sizeGroupId: '', packagingUnitId: '', unitCount: '', supplierRef: '', notes: '', destinationBranchId: '' });
      setReceiveNewPackaging([]);
      loadPackaged();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to receive stock', true);
    } finally {
      setActionLoading(false);
    }
  }

  async function handleTransfer() {
    if (!transferFor || !transferQty) return;
    const qty = parseInt(transferQty, 10);
    if (!qty || qty < 1) { flash('Enter a valid quantity', true); return; }
    if (isSuperAdmin && !transferBranch) { flash('Enter destination branch', true); return; }
    setActionLoading(true);
    try {
      await transferToBranch({
        variantId: transferFor.variantId,
        quantity: qty,
        destinationBranchId: isSuperAdmin ? transferBranch : (branchId ?? ''),
        reason: transferReason || undefined,
      });
      flash(`Transferred ${qty} pairs to ${isSuperAdmin ? transferBranch : 'your branch'}`);
      resetTransfer();
      loadGlobal();
      loadShelf();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to transfer', true);
    } finally {
      setActionLoading(false);
    }
  }

  // ── Helpers ────────────────────────────────────────────────────────────

  // Get display prices for a size group — uses first variant's prices as representative.
  function groupPriceDisplay(group: ProductSizeGroup): string {
    const wholesale = group.variants[0]?.wholesalePrice;
    const retail = group.variants[0]?.retailPrice;
    if (!wholesale && !retail) return 'Not set';
    return `Wholesale KES ${Number(wholesale).toLocaleString()} · Retail KES ${Number(retail).toLocaleString()}`;
  }

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <div className={styles.root}>

      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Inventory</h1>
          <p className={styles.subtitle}>
            {isSuperAdmin
              ? 'Global warehouse · All branches'
              : `Branch: ${branchId}`}
          </p>
        </div>
        <div className={styles.tabs}>
          {(['global', 'backstore', 'branch', 'products'] as const)
            .filter((t) => t !== 'global' || isFeatureOn('warehouse.global_ui'))
            .map((t) => (
            <button
              key={t}
              className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
              onClick={() => setTab(t)}
            >
              {t === 'global' ? 'Warehouse' : t === 'backstore' ? 'Back store' : t === 'branch' ? 'My shelf' : 'Products & prices'}
            </button>
          ))}
        </div>
      </div>

      {error && <div className={styles.flashError}>{error}</div>}
      {success && <div className={styles.flashSuccess}>{success}</div>}

      {/* ── WAREHOUSE / GLOBAL TAB ── */}
      {tab === 'global' && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionCount}>Warehouse stock</span>
            <div style={{ display: 'flex', gap: 8 }}>
              {isSuperAdmin && (
                <button className={styles.addProductBtn} onClick={() => setShowReceiveNew((v) => !v)}>
                  + Receive stock
                </button>
              )}
              <button className={styles.refreshBtn} onClick={() => { loadGlobal(); loadPackaged(); }}>↻ Refresh</button>
            </div>
          </div>

          {/* Receive new stock form */}
          {isSuperAdmin && showReceiveNew && (
            <div className={styles.inlinePanel} style={{ marginBottom: 16 }}>
              <p className={styles.inlinePanelTitle}>Receive stock from supplier</p>
              <div className={styles.inlineRow2}>
                <select
                  className={styles.inlineInput}
                  value={receiveNewForm.productId}
                  onChange={async (e) => {
                    const pid = e.target.value;
                    setReceiveNewForm((p) => ({ ...p, productId: pid, sizeGroupId: '', packagingUnitId: '' }));
                    setReceiveNewPackaging([]);
                  }}
                >
                  <option value="">Select product</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <select
                  className={styles.inlineInput}
                  value={receiveNewForm.sizeGroupId}
                  onChange={async (e) => {
                    const gid = e.target.value;
                    setReceiveNewForm((p) => ({ ...p, sizeGroupId: gid, packagingUnitId: '' }));
                    if (gid && receiveNewForm.productId) {
                      const units = await fetchPackagingUnits(receiveNewForm.productId, gid);
                      setReceiveNewPackaging(units);
                    }
                  }}
                  disabled={!receiveNewForm.productId}
                >
                  <option value="">Select size group</option>
                  {products.find((p) => p.id === receiveNewForm.productId)?.sizeGroups.map((g) => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
                <select
                  className={styles.inlineInput}
                  value={receiveNewForm.packagingUnitId}
                  onChange={(e) => setReceiveNewForm((p) => ({ ...p, packagingUnitId: e.target.value }))}
                  disabled={!receiveNewForm.sizeGroupId}
                >
                  <option value="">Select unit type</option>
                  {receiveNewPackaging.map((u) => (
                    <option key={u.id} value={u.id}>{u.name} ({u.unitType})</option>
                  ))}
                </select>
                <input
                  className={styles.inlineInput}
                  type="number"
                  placeholder="Quantity e.g. 50"
                  min={1}
                  value={receiveNewForm.unitCount}
                  onChange={(e) => setReceiveNewForm((p) => ({ ...p, unitCount: e.target.value }))}
                />
                <input
                  className={styles.inlineInput}
                  placeholder="Supplier ref (optional)"
                  value={receiveNewForm.supplierRef}
                  onChange={(e) => setReceiveNewForm((p) => ({ ...p, supplierRef: e.target.value }))}
                />
                <select
                  className={styles.inlineInput}
                  value={receiveNewForm.destinationBranchId}
                  onChange={(e) => setReceiveNewForm((p) => ({ ...p, destinationBranchId: e.target.value }))}
                >
                  <option value="">Deliver to: Global warehouse (default)</option>
                  {(role === 'SUPER_ADMIN' ? ['kisii', 'oyugis', 'boutique'] : (branchId ? [branchId] : [])).map((b) => (
                    <option key={b} value={b}>Deliver direct to: {b} back store</option>
                  ))}
                </select>
                <button
                  className={styles.inlineConfirmBtn}
                  onClick={handleReceiveNew}
                  disabled={actionLoading || !receiveNewForm.productId || !receiveNewForm.sizeGroupId || !receiveNewForm.packagingUnitId || !receiveNewForm.unitCount}
                >
                  {actionLoading ? '…' : 'Confirm'}
                </button>
                <button className={styles.inlineCancelBtn} onClick={() => { setShowReceiveNew(false); setReceiveNewForm({ productId: '', sizeGroupId: '', packagingUnitId: '', unitCount: '', supplierRef: '', notes: '', destinationBranchId: '' }); setReceiveNewPackaging([]); }}>
                  Cancel
                </button>
              </div>
              <p className={styles.inlineHint}>
                Configure packaging units in Products & prices first (e.g. sack × 5 dozens, dozen × 12 pairs).
                Choosing a branch destination records a rare direct-to-branch delivery (back store) instead of the warehouse.
              </p>
            </div>
          )}

          {loadingPackaged ? (
            <div className={styles.empty}>Loading…</div>
          ) : warehousePackaged.length === 0 && !showReceiveNew ? (
            <div className={styles.empty}>No warehouse stock yet. Click "Receive stock" to record a delivery.</div>
          ) : (
            <div className={styles.tableWrap}>
              {warehousePackaged.map((prod) => (
                <div key={prod.productId} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 4px', borderBottom: '1px solid var(--border)' }}>
                    <button
                      className={styles.expandBtn}
                      onClick={() => setExpandedProduct(expandedProduct === prod.productId ? null : prod.productId)}
                    >
                      {expandedProduct === prod.productId ? '▾' : '▸'} {prod.productName}
                    </button>
                  </div>
                  {expandedProduct === prod.productId && prod.sizeGroups.map((group) => (
                    <div key={group.groupId} style={{ marginLeft: 16, marginTop: 8, marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        <p className={styles.inlinePanelTitle} style={{ margin: 0 }}>{group.groupName}</p>
                        {isSuperAdmin && (
                          <button
                            className={styles.addStockBtn}
                            onClick={() => setReceivingFor(
                              receivingFor?.groupId === group.groupId ? null :
                              { productId: prod.productId, groupId: group.groupId, groupName: group.groupName, productName: prod.productName }
                            )}
                          >
                            + Receive
                          </button>
                        )}
                      </div>
                      <table className={styles.table}>
                        <thead>
                          <tr>
                            <th>Unit</th>
                            <th>Type</th>
                            <th className={styles.right}>Count</th>
                            <th className={styles.right}>Updated</th>
                            <th className={styles.right}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {group.units.map((u) => {
                            const isTransferring = transferPackagedFor?.packagingUnitId === u.unitId && transferPackagedFor?.groupId === group.groupId;
                            return (
                              <React.Fragment key={u.unitId}>
                                <tr className={isTransferring ? styles.rowHighlight : ''}>
                                  <td>{u.unitName}</td>
                                  <td className={styles.sku}>{u.unitType}</td>
                                  <td className={styles.right}>{u.unitCount.toLocaleString()}</td>
                                  <td className={styles.right} style={{ fontSize: 11, color: 'var(--text-dim)' }}>
                                    {new Date(u.updatedAt).toLocaleDateString()}
                                  </td>
                                  <td className={styles.right}>
                                    {isSuperAdmin && u.unitCount > 0 && (
                                      <button
                                        className={`${styles.transferBtn} ${isTransferring ? styles.btnActive : ''}`}
                                        onClick={() => {
                                          if (isTransferring) {
                                            setTransferPackagedFor(null);
                                          } else {
                                            setTransferPackagedFor({
                                              productId: prod.productId,
                                              groupId: group.groupId,
                                              groupName: group.groupName,
                                              productName: prod.productName,
                                              packagingUnitId: u.unitId,
                                              unitName: u.unitName,
                                              available: u.unitCount,
                                            });
                                            setTransferPackagedForm({ unitCount: '', destinationBranchId: isSuperAdmin ? '' : (branchId ?? ''), reason: '' });
                                          }
                                        }}
                                      >
                                        Transfer
                                      </button>
                                    )}
                                  </td>
                                </tr>
                                {isTransferring && (
                                  <tr className={styles.inlineRow}>
                                    <td colSpan={5}>
                                      <div className={styles.inlinePanel}>
                                        <p className={styles.inlinePanelTitle}>
                                          Transfer {u.unitName}s — {prod.productName} ({group.groupName})
                                          <span style={{ color: 'var(--text-dim)', marginLeft: 8 }}>{u.unitCount} available</span>
                                        </p>
                                        <div className={styles.inlineRow2}>
                                          <input
                                            className={styles.inlineInput}
                                            type="number"
                                            placeholder={`Units e.g. 10 (max ${u.unitCount})`}
                                            min={1}
                                            max={u.unitCount}
                                            value={transferPackagedForm.unitCount}
                                            onChange={(e) => setTransferPackagedForm((p) => ({ ...p, unitCount: e.target.value }))}
                                            autoFocus
                                          />
                                          <input
                                            className={styles.inlineInput}
                                            placeholder="Destination branch e.g. kisii"
                                            value={transferPackagedForm.destinationBranchId}
                                            readOnly={!isFeatureOn('branches.multi_branch_ui') && !isSuperAdmin}
                                            onChange={(e) => setTransferPackagedForm((p) => ({ ...p, destinationBranchId: e.target.value }))}
                                          />
                                          <input
                                            className={styles.inlineInput}
                                            placeholder="Reason (optional)"
                                            value={transferPackagedForm.reason}
                                            onChange={(e) => setTransferPackagedForm((p) => ({ ...p, reason: e.target.value }))}
                                          />
                                          <button
                                            className={styles.inlineConfirmBtn}
                                            onClick={handleTransferPackaged}
                                            disabled={actionLoading || !transferPackagedForm.unitCount || !transferPackagedForm.destinationBranchId}
                                          >
                                            {actionLoading ? '…' : 'Transfer'}
                                          </button>
                                          <button className={styles.inlineCancelBtn} onClick={() => setTransferPackagedFor(null)}>Cancel</button>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            );
                          })}
                        </tbody>
                      </table>
                      {receivingFor?.groupId === group.groupId && (
                        <div className={styles.inlinePanel} style={{ marginTop: 8 }}>
                          <p className={styles.inlinePanelTitle}>
                            Receive stock — {prod.productName} ({group.groupName})
                          </p>
                          <div className={styles.inlineRow2}>
                            <input
                              className={styles.inlineInput}
                              type="number"
                              placeholder="Units received e.g. 50"
                              min={1}
                              value={receiveForm.unitCount}
                              onChange={(e) => setReceiveForm((p) => ({ ...p, unitCount: e.target.value }))}
                              autoFocus
                            />
                            <input
                              className={styles.inlineInput}
                              placeholder="Supplier ref (optional)"
                              value={receiveForm.supplierRef}
                              onChange={(e) => setReceiveForm((p) => ({ ...p, supplierRef: e.target.value }))}
                            />
                            <input
                              className={styles.inlineInput}
                              placeholder="Notes (optional)"
                              value={receiveForm.notes}
                              onChange={(e) => setReceiveForm((p) => ({ ...p, notes: e.target.value }))}
                            />
                            <select
                              className={styles.inlineInput}
                              value={receiveForm.destinationBranchId}
                              onChange={(e) => setReceiveForm((p) => ({ ...p, destinationBranchId: e.target.value }))}
                            >
                              <option value="">Deliver to: Global warehouse (default)</option>
                              {(role === 'SUPER_ADMIN' ? ['kisii', 'oyugis', 'boutique'] : (branchId ? [branchId] : [])).map((b) => (
                                <option key={b} value={b}>Deliver direct to: {b} back store</option>
                              ))}
                            </select>
                            <button className={styles.inlineConfirmBtn} onClick={handleReceive} disabled={actionLoading || !receiveForm.unitCount}>
                              {actionLoading ? '…' : 'Confirm'}
                            </button>
                            <button className={styles.inlineCancelBtn} onClick={() => { setReceivingFor(null); setReceiveForm({ packagingUnitId: '', unitCount: '', supplierRef: '', notes: '', destinationBranchId: '' }); }}>Cancel</button>
                          </div>
                          <p className={styles.inlineHint}>
                            Direct branch delivery skips the warehouse — stock lands in the branch back store, then crack it open to the shelf as usual. Packaging config lives in Products & prices.
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── BACK STORE TAB ── */}
      {tab === 'backstore' && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionCount}>Back store at {branchId}</span>
            <button className={styles.refreshBtn} onClick={loadBackStore}>↻ Refresh</button>
          </div>

          {loadingBackStore ? (
            <div className={styles.empty}>Loading…</div>
          ) : backStoreItems.length === 0 ? (
            <div className={styles.empty}>No back store stock yet. Transfer sacks/boxes from the warehouse.</div>
          ) : (
            <div className={styles.tableWrap}>
              {backStoreItems.map((prod) => (
                <div key={prod.productId} style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 4px', borderBottom: '1px solid var(--border)' }}>
                    <button
                      className={styles.expandBtn}
                      onClick={() => setExpandedProduct(expandedProduct === prod.productId ? null : prod.productId)}
                    >
                      {expandedProduct === prod.productId ? '▾' : '▸'} {prod.productName}
                    </button>
                  </div>
                  {expandedProduct === prod.productId && prod.sizeGroups.map((group: any) => (
                    <div key={group.groupId} style={{ marginLeft: 16, marginTop: 8, marginBottom: 8 }}>
                      <p className={styles.inlinePanelTitle} style={{ marginBottom: 6 }}>
                        {group.groupName}
                        <span style={{ color: 'var(--text-dim)', marginLeft: 8, fontSize: 11 }}>
                          sizes {group.sizeRunMin}–{group.sizeRunMax}
                        </span>
                      </p>
                      <table className={styles.table}>
                        <thead>
                          <tr>
                            <th>Unit</th>
                            <th>Type</th>
                            <th className={styles.right}>Count</th>
                            <th className={styles.right}>Pairs/unit</th>
                            <th className={styles.right}>Total pairs</th>
                            <th className={styles.right}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {group.units.map((u: any) => {
                            const isCracking = crackingFor?.stockId === u.stockId;
                            const crackTotalPairs = (parseInt(crackQty, 10) || 0) * u.pairsPerUnit;
                            const splitSum = splitVariants
                              ? splitVariants.reduce((acc, v) => acc + (parseInt(splitPairs[v.id] ?? '', 10) || 0), 0)
                              : 0;
                            return (
                              <React.Fragment key={u.stockId}>
                                <tr className={isCracking ? styles.rowHighlight : ''}>
                                  <td>{u.unitName}</td>
                                  <td className={styles.sku}>{u.unitType}</td>
                                  <td className={styles.right}>{u.unitCount.toLocaleString()}</td>
                                  <td className={styles.right}>{u.pairsPerUnit}</td>
                                  <td className={styles.right}>{(u.unitCount * u.pairsPerUnit).toLocaleString()}</td>
                                  <td className={styles.right}>
                                    <button
                                      className={`${styles.addStockBtn} ${isCracking ? styles.btnActive : ''}`}
                                      onClick={() => {
                                        if (isCracking) {
                                          setCrackingFor(null);
                                          setCrackQty('');
                                          setCustomSplit(false);
                                          setSplitVariants(null);
                                          setSplitPairs({});
                                        } else {
                                          setCrackingFor({
                                            stockId: u.stockId,
                                            unitName: u.unitName,
                                            available: u.unitCount,
                                            pairsPerUnit: u.pairsPerUnit,
                                            productName: prod.productName,
                                            groupName: group.groupName,
                                            productId: prod.productId,
                                            groupId: group.groupId,
                                          });
                                          setCrackQty('');
                                          setCustomSplit(false);
                                          setSplitVariants(null);
                                          setSplitPairs({});
                                        }
                                      }}
                                    >
                                      🔓 Crack open
                                    </button>
                                  </td>
                                </tr>
                                {isCracking && (
                                  <tr className={styles.inlineRow}>
                                    <td colSpan={6}>
                                      <div className={styles.inlinePanel}>
                                        <p className={styles.inlinePanelTitle}>
                                          Crack open {u.unitName}s — {prod.productName} ({group.groupName})
                                        </p>
                                        <p className={styles.inlineHint}>
                                          {customSplit
                                            ? <>Exact per-size split — every pair in the packed unit must be assigned. Server rejects totals that don't add up.</>
                                            : <>1 {u.unitName} = {u.pairsPerUnit} pairs distributed evenly across {group.sizeRunMax - group.sizeRunMin + 1} sizes
                                              ({Math.floor(u.pairsPerUnit / (group.sizeRunMax - group.sizeRunMin + 1))} pairs per size)</>}
                                        </p>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-mid)', margin: '4px 0 8px', cursor: 'pointer' }}>
                                          <input
                                            type="checkbox"
                                            checked={customSplit}
                                            onChange={async (e) => {
                                              const on = e.target.checked;
                                              setCustomSplit(on);
                                              if (!on) { setSplitVariants(null); setSplitPairs({}); return; }
                                              if (!crackingFor) return;
                                              try {
                                                const groups = await listSizeGroups(crackingFor.productId);
                                                const g = groups.find((x) => x.id === crackingFor.groupId);
                                                const variants = [...(g?.variants ?? [])].sort((a, b) => parseInt(a.size, 10) - parseInt(b.size, 10));
                                                setSplitVariants(variants);
                                                const q = parseInt(crackQty, 10) || 0;
                                                const total = q * crackingFor.pairsPerUnit;
                                                const base = Math.floor(total / variants.length);
                                                const rem = total % variants.length;
                                                const rec: Record<string, string> = {};
                                                variants.forEach((v, i) => { rec[v.id] = String(base + (i < rem ? 1 : 0)); });
                                                setSplitPairs(rec);
                                              } catch {
                                                flash('Failed to load sizes for this group', true);
                                                setCustomSplit(false);
                                              }
                                            }}
                                          />
                                          Custom size split (lopsided sack)
                                        </label>
                                        {customSplit && splitVariants && (
                                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'flex-end', marginBottom: 8 }}>
                                            {splitVariants.map((v) => (
                                              <label key={v.id} style={{ display: 'flex', flexDirection: 'column', fontSize: 11, color: 'var(--text-dim)', gap: 2 }}>
                                                <span>Size {v.size}</span>
                                                <input
                                                  className={styles.inlineInput}
                                                  style={{ width: 64 }}
                                                  type="number"
                                                  min={0}
                                                  value={splitPairs[v.id] ?? ''}
                                                  onChange={(e) => setSplitPairs((p) => ({ ...p, [v.id]: e.target.value }))}
                                                />
                                              </label>
                                            ))}
                                            <button
                                              type="button"
                                              className={styles.inlineCancelBtn}
                                              onClick={() => {
                                                const q = parseInt(crackQty, 10) || 0;
                                                const total = q * u.pairsPerUnit;
                                                const base = Math.floor(total / splitVariants.length);
                                                const rem = total % splitVariants.length;
                                                const rec: Record<string, string> = {};
                                                splitVariants.forEach((v, i) => { rec[v.id] = String(base + (i < rem ? 1 : 0)); });
                                                setSplitPairs(rec);
                                              }}
                                            >
                                              ↺ Even split
                                            </button>
                                            <span style={{ fontSize: 13, fontWeight: 600, color: splitSum === crackTotalPairs ? 'var(--accent)' : 'var(--danger, #e5484d)' }}>
                                              {splitSum} / {crackTotalPairs} pairs
                                            </span>
                                          </div>
                                        )}
                                        <div className={styles.inlineRow2}>
                                          <input
                                            className={styles.inlineInput}
                                            type="number"
                                            placeholder={`Units to crack (max ${u.unitCount})`}
                                            min={1}
                                            max={u.unitCount}
                                            value={crackQty}
                                            onChange={(e) => setCrackQty(e.target.value)}
                                            autoFocus
                                          />
                                          <span style={{ color: 'var(--text-mid)', fontSize: 13, padding: '0 8px' }}>
                                            → {crackQty ? parseInt(crackQty) * u.pairsPerUnit : 0} pairs total
                                          </span>
                                          <button
                                            className={styles.inlineConfirmBtn}
                                            onClick={handleCrackOpen}
                                            disabled={actionLoading || !crackQty || (customSplit && (!splitVariants || splitSum !== crackTotalPairs))}
                                          >
                                            {actionLoading ? '…' : 'Confirm'}
                                          </button>
                                          <button className={styles.inlineCancelBtn} onClick={() => { setCrackingFor(null); setCrackQty(''); setCustomSplit(false); setSplitVariants(null); setSplitPairs({}); }}>Cancel</button>
                                        </div>
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── BRANCH SHELF TAB ── */}
      {tab === 'branch' && (
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionCount}>Shelf stock at {branchId}</span>
            <button className={styles.refreshBtn} onClick={loadShelf}>↻ Refresh</button>
          </div>

          {loadingShelf ? (
            <div className={styles.empty}>Loading…</div>
          ) : shelfItems.length === 0 ? (
            <div className={styles.empty}>No shelf stock yet. Transfer from the warehouse.</div>
          ) : (
            <div className={styles.tableWrap}>
              {groupShelfStock(shelfItems).map((prod) => (
                <div key={prod.productId} style={{ marginBottom: 16 }}>
                  {/* Product header */}
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 4px', borderBottom: '1px solid var(--border)' }}
                  >
                    <button
                      className={styles.expandBtn}
                      onClick={() => setExpandedProduct(expandedProduct === prod.productId ? null : prod.productId)}
                    >
                      {expandedProduct === prod.productId ? '▾' : '▸'} {prod.productName}
                    </button>
                    <span style={{ color: 'var(--text-dim)', fontSize: 12 }}>
                      {prod.sizeGroups.length} group{prod.sizeGroups.length !== 1 ? 's' : ''}
                    </span>
                    <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--text-mid)' }}>
                      {(prod.totalPairs - prod.totalReserved).toLocaleString()} free
                      <span style={{ color: 'var(--text-dim)', marginLeft: 6 }}>
                        / {prod.totalPairs.toLocaleString()} total
                      </span>
                    </span>
                  </div>

                  {/* Expanded size groups */}
                  {expandedProduct === prod.productId && prod.sizeGroups.map((group) => (
                    <div key={group.groupId} style={{ marginTop: 8, marginLeft: 16 }}>
                      <p className={styles.inlinePanelTitle} style={{ marginBottom: 6 }}>
                        {group.groupName}
                        <span style={{ marginLeft: 8, color: 'var(--text-dim)', fontSize: 11 }}>
                          {(group.totalPairs - group.totalReserved).toLocaleString()} free / {group.totalPairs.toLocaleString()} total
                        </span>
                      </p>
                      <table className={styles.table}>
                        <thead>
                          <tr>
                            <th>Size</th>
                            <th>SKU</th>
                            <th className={styles.right}>Pairs</th>
                            <th className={styles.right}>Reserved</th>
                            <th className={styles.right}>Free</th>
                          </tr>
                        </thead>
                        <tbody>
                          {group.variants
                            .filter((v) => v.variant.size !== 'DEFAULT')
                            .map((item) => {
                              const free = item.pairCount - item.reservedPairs;
                              return (
                                <tr key={item.id}>
                                  <td>{item.variant.size}</td>
                                  <td className={styles.sku}>{item.variant.sku}</td>
                                  <td className={styles.right}>{item.pairCount.toLocaleString()}</td>
                                  <td className={styles.right}>{item.reservedPairs.toLocaleString()}</td>
                                  <td className={`${styles.right} ${free < item.lowStockThreshold ? styles.lowStock : ''}`}>
                                    {free.toLocaleString()}
                                  </td>
                                </tr>
                              );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── PRODUCTS & PRICES TAB ── */}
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



          {/* Add product form */}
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
                  placeholder="Wholesale price KES"
                  min={0}
                  value={newProduct.wholesalePrice}
                  onChange={(e) => setNewProduct((p) => ({ ...p, wholesalePrice: e.target.value }))}
                />
                <input
                  className={`${styles.inlineInput} ${styles.inlineInputPrice}`}
                  type="number"
                  placeholder="Retail price KES"
                  min={0}
                  value={newProduct.retailPrice}
                  onChange={(e) => setNewProduct((p) => ({ ...p, retailPrice: e.target.value }))}
                />
                <button
                  type="button"
                  className={styles.suggestBtn}
                  title="Suggest a retail price from the wholesale price (advisory)"
                  onClick={() => applySuggestedRetail(newProduct.wholesalePrice, (retail) => setNewProduct((p) => ({ ...p, retailPrice: String(retail) })))}
                >
                  ✨ Suggest
                </button>
                <input
                  className={styles.inlineInput}
                  type="number"
                  placeholder="Size run from e.g. 36"
                  min={1}
                  value={newProduct.sizeRunMin}
                  onChange={(e) => setNewProduct((p) => ({ ...p, sizeRunMin: e.target.value }))}
                />
                <input
                  className={styles.inlineInput}
                  type="number"
                  placeholder="Size run to e.g. 45"
                  min={1}
                  value={newProduct.sizeRunMax}
                  onChange={(e) => setNewProduct((p) => ({ ...p, sizeRunMax: e.target.value }))}
                />
                <button className={styles.inlineConfirmBtn} onClick={handleCreateProduct} disabled={actionLoading}>
                  {actionLoading ? '…' : 'Create'}
                </button>
                <button className={styles.inlineCancelBtn} onClick={() => setShowAddProduct(false)}>
                  Cancel
                </button>
              </div>
              <div className={styles.inlineRow2} style={{ marginTop: 8 }}>
                <input
                  className={styles.inlineInput}
                  placeholder="Art number e.g. TN 190 (optional)"
                  value={newProduct.artNumber}
                  onChange={(e) => setNewProduct((p) => ({ ...p, artNumber: e.target.value }))}
                />
                <input
                  className={styles.inlineInput}
                  placeholder="Design e.g. TN Requin (optional)"
                  value={newProduct.design}
                  onChange={(e) => setNewProduct((p) => ({ ...p, design: e.target.value }))}
                />
                <input
                  className={styles.inlineInput}
                  placeholder="Colours, comma-separated e.g. Black/White, Red"
                  value={newProduct.colours}
                  onChange={(e) => setNewProduct((p) => ({ ...p, colours: e.target.value }))}
                />
                <input
                  className={styles.inlineInput}
                  placeholder="Image URLs, comma-separated (optional)"
                  value={newProduct.images}
                  onChange={(e) => setNewProduct((p) => ({ ...p, images: e.target.value }))}
                />
              </div>
              <p className={styles.inlineHint}>
                Providing a size run generates variants automatically (e.g. 36–45 → 10 sizes).
                Leave blank to create the product with no sizes — add a size group afterwards to make it sellable.
                Art number is the company-issued product-level number; SKU stays the internal per-variant fcode.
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
                    <th>Name</th>
                    <th>Sizes</th>
                    <th>Status</th>
                    <th className={styles.right}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <React.Fragment key={product.id}>
                      <tr className={editingPriceFor === product.id ? styles.rowHighlight : ''}>

                        {/* Name */}
                        <td className={styles.productName}>
                          {editingProduct?.id === product.id ? (
                            <input
                              className={styles.inlineEditInput}
                              value={editingProduct.name}
                              onChange={(e) => setEditingProduct((p) => p ? { ...p, name: e.target.value } : p)}
                              autoFocus
                            />
                          ) : (
                            <>
                              <button
                                className={styles.expandBtn}
                                onClick={() => setExpandedProduct(expandedProduct === product.id ? null : product.id)}
                              >
                                {expandedProduct === product.id ? '▾' : '▸'} {product.name}
                              </button>
                              {product.artNumber && <span className={styles.artNumBadge}>{product.artNumber}</span>}
                            </>
                          )}
                        </td>

                        {/* Size run summary */}
                        <td className={styles.sku}>
                          {product.sizeGroups.length > 0 ? (
                            <span>
                              {product.sizeGroups.map((g, i) => (
                                <span key={g.id}>
                                  {i > 0 && <span style={{ color: 'var(--text-dim)', margin: '0 4px' }}>·</span>}
                                  <span title={`${g.sizeRunMin}–${g.sizeRunMax}`}>
                                    {g.name}
                                    <span style={{ color: 'var(--text-dim)', marginLeft: 3 }}>
                                      ({g.sizeRunMax - g.sizeRunMin + 1})
                                    </span>
                                  </span>
                                </span>
                              ))}
                            </span>
                          ) : (
                            <span className={styles.priceUnset}>No sizes yet</span>
                          )}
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
                                <button className={styles.inlineCancelBtn} onClick={() => setEditingProduct(null)}>Cancel</button>
                              </>
                            ) : (
                              <>

                                {isSuperAdmin && (
                                  <button className={styles.editBtn} onClick={() => { setEditingProduct(product); closePriceEdit(); }}>
                                    Edit
                                  </button>
                                )}
                                {isSuperAdmin && (
                                  product.status === 'ACTIVE' ? (
                                    <button className={styles.discontinueBtn} onClick={() => handleDiscontinue(product)} disabled={actionLoading}>Discontinue</button>
                                  ) : (
                                    <button className={styles.reactivateBtn} onClick={() => handleReactivate(product)} disabled={actionLoading}>Reactivate</button>
                                  )
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      </tr>

                      {/* Edit product details — art number / design / colours / images */}
                      {editingProduct?.id === product.id && (
                        <tr className={styles.inlineRow}>
                          <td colSpan={5}>
                            <div className={styles.inlinePanel}>
                              <p className={styles.inlinePanelTitle}>Product details — {editingProduct.name}</p>
                              <div className={styles.inlineRow2}>
                                <input
                                  className={styles.inlineInput}
                                  placeholder="Art number e.g. TN 190"
                                  value={editingProduct.artNumber ?? ''}
                                  onChange={(e) => setEditingProduct((p) => p ? { ...p, artNumber: e.target.value } : p)}
                                />
                                <input
                                  className={styles.inlineInput}
                                  placeholder="Design e.g. TN Requin"
                                  value={editingProduct.design ?? ''}
                                  onChange={(e) => setEditingProduct((p) => p ? { ...p, design: e.target.value } : p)}
                                />
                                <input
                                  className={styles.inlineInput}
                                  placeholder="Colours, comma-separated"
                                  value={editingProduct.colours ?? ''}
                                  onChange={(e) => setEditingProduct((p) => p ? { ...p, colours: e.target.value } : p)}
                                />
                                <input
                                  className={styles.inlineInput}
                                  placeholder="Image URLs, comma-separated (first = primary)"
                                  value={editingProduct.images ?? ''}
                                  onChange={(e) => setEditingProduct((p) => p ? { ...p, images: e.target.value } : p)}
                                />
                                <label className={styles.inlineInput} style={{ cursor: uploadingProductImage ? 'wait' : 'pointer' }}>
                                  {uploadingProductImage ? 'Processing image…' : 'Upload image (JPEG, PNG, WebP or AVIF; max 10 MB)'}
                                  <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={uploadingProductImage} style={{ display: 'block', marginTop: 6 }} onChange={(e) => { const file = e.currentTarget.files?.[0]; void handleUploadProductImage(editingProduct.id, file); e.currentTarget.value = ''; }} />
                                </label>
                                {(editingProduct.images || '').split(',').map((url) => url.trim()).filter(Boolean).map((url) => {
                                  const imageId = url.match(/\/products\/[0-9a-f-]{36}\/([0-9a-f-]{36})\/(?:medium|thumb|full)-[a-f0-9]{8}\.webp/i)?.[1];
                                  return <div key={url} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: 6, border: '1px solid #ddd', borderRadius: 8 }}>
                                    <img src={url} alt="Product image preview" width={64} height={64} style={{ objectFit: 'cover', borderRadius: 5 }} />
                                    {imageId && <>
                                      <label style={{ fontSize: 12, cursor: uploadingProductImage ? 'wait' : 'pointer' }}>Replace
                                        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={uploadingProductImage} style={{ display: 'block', width: 150 }} onChange={(e) => { const file = e.currentTarget.files?.[0]; void handleUploadProductImage(editingProduct.id, file, imageId); e.currentTarget.value = ''; }} />
                                      </label>
                                      <button type="button" className={styles.inlineConfirmBtn} disabled={uploadingProductImage} onClick={() => void handleDeleteProductImage(editingProduct.id, imageId, url)}>Remove</button>
                                    </>}
                                  </div>;
                                })}
                                <textarea
                                  className={styles.inlineInput}
                                  placeholder="Description"
                                  value={editingProduct.description ?? ''}
                                  onChange={(e) => setEditingProduct((p) => p ? { ...p, description: e.target.value } : p)}
                                  rows={2}
                                  style={{ flexBasis: '100%' }}
                                />
                              </div>
                              <p className={styles.inlineHint}>
                                Art number is company-issued and product-level (unique). SKU stays the internal per-variant fcode.
                                Colours/images are comma-separated for now — they promote to their own tables with the storefront.
                                Save with the Save button above.
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}

                      {/* Expanded variant list */}
                      {expandedProduct === product.id && (
                        <tr className={styles.inlineRow}>
                          <td colSpan={5}>
                            <div className={styles.inlinePanel}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                <p className={styles.inlinePanelTitle} style={{ margin: 0 }}>
                                  Size groups — {product.name}
                                </p>
                                {isSuperAdmin && (
                                  <button
                                    className={styles.addStockBtn}
                                    onClick={() => {
                                    if (addingSizeGroup === product.id) {
                                      setAddingSizeGroup(null);
                                    } else {
                                      setNewSizeGroup({ name: '', sizeRunMin: '', sizeRunMax: '', wholesalePrice: '', retailPrice: '', pairingRuleApplies: false });
                                      setAddingSizeGroup(product.id);
                                    }
                                  }}
                                  >
                                    + Add size group
                                  </button>
                                )}
                              </div>

                              {/* Add size group form */}
                              {addingSizeGroup === product.id && (
                                <div className={styles.inlinePanel} style={{ marginBottom: 12, backgroundColor: 'var(--surface-high)' }}>
                                  <p className={styles.inlinePanelTitle}>New size group</p>
                                  <div className={styles.inlineRow2}>
                                    <input
                                      className={styles.inlineInput}
                                      placeholder="Name e.g. 36-41"
                                      value={newSizeGroup.name}
                                      onChange={(e) => setNewSizeGroup((p) => ({ ...p, name: e.target.value }))}
                                      autoFocus
                                    />
                                    <input
                                      className={styles.inlineInput}
                                      type="number"
                                      placeholder="Size from e.g. 36"
                                      value={newSizeGroup.sizeRunMin}
                                      onChange={(e) => setNewSizeGroup((p) => ({ ...p, sizeRunMin: e.target.value }))}
                                    />
                                    <input
                                      className={styles.inlineInput}
                                      type="number"
                                      placeholder="Size to e.g. 41"
                                      value={newSizeGroup.sizeRunMax}
                                      onChange={(e) => setNewSizeGroup((p) => ({ ...p, sizeRunMax: e.target.value }))}
                                    />
                                    <input
                                      className={styles.inlineInput}
                                      type="number"
                                      placeholder="Wholesale price KES"
                                      value={newSizeGroup.wholesalePrice}
                                      onChange={(e) => setNewSizeGroup((p) => ({ ...p, wholesalePrice: e.target.value }))}
                                    />
                                    <input
                                      className={styles.inlineInput}
                                      type="number"
                                      placeholder="Retail price KES"
                                      value={newSizeGroup.retailPrice}
                                      onChange={(e) => setNewSizeGroup((p) => ({ ...p, retailPrice: e.target.value }))}
                                    />
                                    <button
                                      type="button"
                                      className={styles.suggestBtn}
                                      title="Suggest a retail price from the wholesale price (advisory)"
                                      onClick={() => applySuggestedRetail(newSizeGroup.wholesalePrice, (retail) => setNewSizeGroup((p) => ({ ...p, retailPrice: String(retail) })))}
                                    >
                                      ✨ Suggest
                                    </button>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-mid)', fontSize: 13 }}>
                                      <input
                                        type="checkbox"
                                        checked={newSizeGroup.pairingRuleApplies}
                                        onChange={(e) => setNewSizeGroup((p) => ({ ...p, pairingRuleApplies: e.target.checked }))}
                                      />
                                      Pairing rule
                                    </label>
                                    <button
                                      className={styles.inlineConfirmBtn}
                                      onClick={() => handleCreateSizeGroup(product.id)}
                                      disabled={actionLoading}
                                    >
                                      {actionLoading ? '…' : 'Create'}
                                    </button>
                                    <button className={styles.inlineCancelBtn} onClick={() => setAddingSizeGroup(null)}>Cancel</button>
                                  </div>
                                  <p className={styles.inlineHint}>
                                    Creates variants automatically e.g. 36-41 → TN-190-36 … TN-190-41
                                  </p>
                                </div>
                              )}

                              {/* Size groups list */}
                              {product.sizeGroups.length > 0 ? (
                                product.sizeGroups.map((group) => (
                                  <div key={group.id} style={{ marginBottom: 12 }}>
                                    <p className={styles.inlinePanelTitle} style={{ marginBottom: 6 }}>
                                      {group.name}
                                      <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-dim)' }}>
                                        {group.sizeRunMin}–{group.sizeRunMax}
                                      </span>
                                      {group.pairingRuleApplies && (
                                        <span className={styles.inheritedBadge} style={{ marginLeft: 8 }}>
                                          pairing rule on{group.pairingLeniencyEnabled ? ' (leniency)' : ''}
                                        </span>
                                      )}
                                    </p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                                      <span style={{ color: 'var(--text-mid)', fontSize: 13 }}>
                                        Price: <strong>{groupPriceDisplay(group)}</strong>
                                      </span>
                                      {isSuperAdmin && (
                                        <button
                                          className={`${styles.priceBtn} ${editingPriceFor === group.id ? styles.btnActive : ''}`}
                                          onClick={() => editingPriceFor === group.id ? closePriceEdit() : openGroupPriceEdit(group)}
                                        >
                                          {group.variants[0]?.wholesalePrice ? '✎ Price' : '+ Price'}
                                        </button>
                                      )}
                                      {isSuperAdmin && (
                                        <button
                                          className={`${styles.priceBtn} ${editingPairingFor === group.id ? styles.btnActive : ''}`}
                                          onClick={() => editingPairingFor === group.id ? closePairingEdit() : openPairingEdit(group)}
                                        >
                                          ✎ Pairing
                                        </button>
                                      )}
                                    </div>
                                    {editingPairingFor === group.id && (
                                      <div className={styles.inlinePanel} style={{ marginBottom: 8 }}>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, marginBottom: 6 }}>
                                          <input
                                            type="checkbox"
                                            checked={editingPairingRuleApplies}
                                            onChange={(e) => setEditingPairingRuleApplies(e.target.checked)}
                                          />
                                          Pairing rule applies (require mirror size for wholesale)
                                        </label>
                                        {editingPairingRuleApplies && (
                                          <>
                                            <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, marginBottom: 6 }}>
                                              <input
                                                type="checkbox"
                                                checked={editingPairingLeniencyEnabled}
                                                onChange={(e) => setEditingPairingLeniencyEnabled(e.target.checked)}
                                              />
                                              Allow selling solo when the mirror size is out of shelf stock
                                            </label>
                                            {editingPairingLeniencyEnabled && (
                                              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, marginBottom: 6 }}>
                                                Leniency scope:
                                                <select
                                                  className={styles.inlineInput}
                                                  value={editingLeniencyScope}
                                                  onChange={(e) => setEditingLeniencyScope(e.target.value as 'PER_MIRROR_PAIR' | 'WHOLE_RUN')}
                                                >
                                                  <option value="PER_MIRROR_PAIR">Per mirror pair</option>
                                                  <option value="WHOLE_RUN">Whole run</option>
                                                </select>
                                              </label>
                                            )}
                                          </>
                                        )}
                                        <div className={styles.inlineRow2}>
                                          <button
                                            className={styles.inlineConfirmBtn}
                                            onClick={() => handleSavePairing(group)}
                                            disabled={actionLoading}
                                          >
                                            {actionLoading ? '…' : 'Save'}
                                          </button>
                                          <button className={styles.inlineCancelBtn} onClick={closePairingEdit}>Cancel</button>
                                        </div>
                                        <p className={styles.inlineHint}>
                                          Applies to all sizes in {group.name}. Leniency lets a size sell alone (with a warning) when its shelf stock outweighs its paired mirror size — useful when retail already sold the mirror size or you're clearing deadstock.
                                        </p>
                                      </div>
                                    )}
                                    {editingPriceFor === group.id && (
                                      <div className={styles.inlinePanel} style={{ marginBottom: 8 }}>
                                        <div className={styles.inlineRow2}>
                                          <input
                                            className={`${styles.inlineInput} ${styles.inlineInputPrice}`}
                                            type="number"
                                            placeholder="New wholesale price KES"
                                            min={0}
                                            value={editingWholesaleVal}
                                            onChange={(e) => setEditingWholesaleVal(e.target.value)}
                                            autoFocus
                                          />
                                          <input
                                            className={`${styles.inlineInput} ${styles.inlineInputPrice}`}
                                            type="number"
                                            placeholder="New retail price KES"
                                            min={0}
                                            value={editingRetailVal}
                                            onChange={(e) => setEditingRetailVal(e.target.value)}
                                          />
                                          <button
                                            type="button"
                                            className={styles.suggestBtn}
                                            title="Suggest a retail price from the wholesale price (advisory)"
                                            onClick={() => applySuggestedRetail(editingWholesaleVal, (retail) => setEditingRetailVal(String(retail)))}
                                          >
                                            ✨ Suggest
                                          </button>
                                          <button
                                            className={styles.inlineConfirmBtn}
                                            onClick={() => handleSaveGroupPrice(group)}
                                            disabled={actionLoading || !editingWholesaleVal || !editingRetailVal}
                                          >
                                            {actionLoading ? '…' : 'Save'}
                                          </button>
                                          <button className={styles.inlineCancelBtn} onClick={closePriceEdit}>Cancel</button>
                                        </div>
                                        <p className={styles.inlineHint}>
                                          Sets prices for all {group.variants.length} sizes in {group.name}
                                        </p>
                                      </div>
                                    )}
                                    <table className={styles.table}>
                                      <thead>
                                        <tr>
                                          <th>Size</th>
                                          <th>SKU</th>
                                          <th className={styles.right}>Wholesale (KES)</th>
                                          <th className={styles.right}>Retail (KES)</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {group.variants.map((v) => (
                                          <tr key={v.id}>
                                            <td>{v.size}</td>
                                            <td className={styles.sku}>{v.sku}</td>
                                            <td className={styles.right}>{Number(v.wholesalePrice).toLocaleString()}</td>
                                            <td className={styles.right}>{Number(v.retailPrice).toLocaleString()}</td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>

                                    {/* Packaging config for this size group */}
                                    <div style={{ marginTop: 10 }}>
                                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                                        <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>📦 Packaging</span>
                                        {(packagingByGroup[group.id] ?? []).length === 0 && (
                                          <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>not configured</span>
                                        )}
                                        {isSuperAdmin && (
                                          <button
                                            className={styles.addStockBtn}
                                            style={{ fontSize: 11, padding: '2px 8px' }}
                                            onClick={() => {
                                              if (addingPackagingFor !== group.id) {
                                                loadPackagingForGroup(product.id, group.id);
                                              }
                                              setAddingPackagingFor(addingPackagingFor === group.id ? null : group.id);
                                              setNewPackaging({ unitType: 'SACK', name: '', countOfChild: '', containsUnitId: '' });
                                            }}
                                          >+ Unit</button>
                                        )}
                                      </div>
                                      {(packagingByGroup[group.id] ?? []).length > 0 && (
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
                                          {(packagingByGroup[group.id] ?? []).map((unit) => (
                                            <div key={unit.id} style={{ background: 'var(--surface-high)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 10px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                                              <span>{unit.name}</span>
                                              <span style={{ color: 'var(--text-dim)' }}>{'\u00d7 ' + unit.countOfChild + (unit.containsUnit ? ' ' + unit.containsUnit.name : ' pairs')}</span>
                                              {isSuperAdmin && (
                                                <button style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', fontSize: 12 }} onClick={() => handleDeletePackagingUnit(product.id, group.id, unit.id)}>✕</button>
                                              )}
                                            </div>
                                          ))}
                                        </div>
                                      )}
                                      {addingPackagingFor === group.id && (
                                        <div className={styles.inlinePanel} style={{ marginTop: 6 }}>
                                          <div className={styles.inlineRow2}>
                                            <select className={styles.inlineInput} value={newPackaging.unitType} onChange={(e) => setNewPackaging((p) => ({ ...p, unitType: e.target.value as PackagingUnit['unitType'] }))}>
                                              {['SACK','BOX','DOZEN','CARTON','PACK','BUNDLE'].map((t) => (
                                                <option key={t} value={t}>{t}</option>
                                              ))}
                                            </select>
                                            <input className={styles.inlineInput} placeholder="Name e.g. sack" value={newPackaging.name} onChange={(e) => setNewPackaging((p) => ({ ...p, name: e.target.value }))} autoFocus />
                                            <input className={styles.inlineInput} type="number" placeholder="Count e.g. 5" min={1} value={newPackaging.countOfChild} onChange={(e) => setNewPackaging((p) => ({ ...p, countOfChild: e.target.value }))} />
                                            <select className={styles.inlineInput} value={newPackaging.containsUnitId} onChange={(e) => setNewPackaging((p) => ({ ...p, containsUnitId: e.target.value }))}>
                                              <option value="">Contains pairs directly</option>
                                              {(packagingByGroup[group.id] ?? []).map((u) => (
                                                <option key={u.id} value={u.id}>{u.name}</option>
                                              ))}
                                            </select>
                                            <button className={styles.inlineConfirmBtn} onClick={() => handleCreatePackagingUnit(product.id, group.id)} disabled={actionLoading}>{actionLoading ? '…' : 'Add'}</button>
                                            <button className={styles.inlineCancelBtn} onClick={() => setAddingPackagingFor(null)}>Cancel</button>
                                          </div>
                                          <p className={styles.inlineHint}>Build from smallest to largest. e.g. first add "dozen × 12 pairs", then "sack × 5 dozens"</p>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <p className={styles.inlineHint}>
                                  No size groups yet. Click "+ Add size group" to configure sizes for this product.
                                </p>
                              )}

                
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
