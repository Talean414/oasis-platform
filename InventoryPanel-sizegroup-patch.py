import sys

path = sys.argv[1]
f = open(path)
content = f.read()
f.close()

# 1. Add createSizeGroup to imports from api
content = content.replace(
    "  createProduct,\n  discontinueProduct,",
    "  createProduct,\n  createSizeGroup,\n  discontinueProduct,"
)
content = content.replace(
    "  type Product,\n  type ShelfStockItem",
    "  type Product,\n  type ProductSizeGroup,\n  type ShelfStockItem"
)

# 2. Add size group state after expandedProduct state
content = content.replace(
    "  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);",
    """  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);
  const [addingSizeGroup, setAddingSizeGroup] = useState<string | null>(null);
  const [newSizeGroup, setNewSizeGroup] = useState({
    name: '', sizeRunMin: '', sizeRunMax: '', price: '',
    pairingRuleApplies: false,
  });"""
)

# 3. Add handleCreateSizeGroup action after handleReactivate
content = content.replace(
    "  // ── Price actions ──────────────────────────────────────────────────────",
    """  async function handleCreateSizeGroup(productId: string) {
    const { name, sizeRunMin, sizeRunMax, price, pairingRuleApplies } = newSizeGroup;
    if (!name || !sizeRunMin || !sizeRunMax || !price) {
      flash('All size group fields are required', true); return;
    }
    setActionLoading(true);
    try {
      await createSizeGroup(productId, {
        name,
        sizeRunMin: parseInt(sizeRunMin, 10),
        sizeRunMax: parseInt(sizeRunMax, 10),
        price: parseFloat(price),
        pairingRuleApplies,
      });
      setAddingSizeGroup(null);
      setNewSizeGroup({ name: '', sizeRunMin: '', sizeRunMax: '', price: '', pairingRuleApplies: false });
      flash('Size group created — variants generated');
      loadProducts();
    } catch (e: any) {
      flash(e?.response?.data?.message ?? 'Failed to create size group', true);
    } finally {
      setActionLoading(false);
    }
  }

  // ── Price actions ──────────────────────────────────────────────────────"""
)

# 4. Replace expanded variant list with size group aware version
old_expanded = """                      {expandedProduct === product.id && (
                        <tr className={styles.inlineRow}>
                          <td colSpan={5}>
                            <div className={styles.inlinePanel}>
                              <p className={styles.inlinePanelTitle}>
                                Variants — {product.name}
                                {product.pairingRuleApplies && (
                                  <span className={styles.inheritedBadge} style={{ marginLeft: 8 }}>pairing rule on</span>
                                )}
                              </p>
                              <table className={styles.table}>
                                <thead>
                                  <tr>
                                    <th>Size</th>
                                    <th>SKU</th>
                                    <th className={styles.right}>Price (KES)</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {product.variants.map((v) => (
                                    <tr key={v.id}>
                                      <td>{v.size}</td>
                                      <td className={styles.sku}>{v.sku}</td>
                                      <td className={styles.right}>{Number(v.price).toLocaleString()}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </td>
                        </tr>
                      )}"""

new_expanded = """                      {expandedProduct === product.id && (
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
                                    onClick={() => setAddingSizeGroup(addingSizeGroup === product.id ? null : product.id)}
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
                                      placeholder="Price KES"
                                      value={newSizeGroup.price}
                                      onChange={(e) => setNewSizeGroup((p) => ({ ...p, price: e.target.value }))}
                                    />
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
                              {(product as any).sizeGroups?.length > 0 ? (
                                (product as any).sizeGroups.map((group: ProductSizeGroup) => (
                                  <div key={group.id} style={{ marginBottom: 12 }}>
                                    <p className={styles.inlinePanelTitle} style={{ marginBottom: 6 }}>
                                      {group.name}
                                      <span style={{ marginLeft: 8, fontSize: 11, color: 'var(--text-dim)' }}>
                                        {group.sizeRunMin}–{group.sizeRunMax}
                                      </span>
                                      {group.pairingRuleApplies && (
                                        <span className={styles.inheritedBadge} style={{ marginLeft: 8 }}>pairing rule on</span>
                                      )}
                                    </p>
                                    <table className={styles.table}>
                                      <thead>
                                        <tr>
                                          <th>Size</th>
                                          <th>SKU</th>
                                          <th className={styles.right}>Price (KES)</th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {group.variants.map((v) => (
                                          <tr key={v.id}>
                                            <td>{v.size}</td>
                                            <td className={styles.sku}>{v.sku}</td>
                                            <td className={styles.right}>{Number(v.price).toLocaleString()}</td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                ))
                              ) : (
                                <p className={styles.inlineHint}>
                                  No size groups yet. Click "+ Add size group" to configure sizes for this product.
                                </p>
                              )}

                              {/* Legacy DEFAULT variants if any */}
                              {product.variants.some((v) => v.size === 'DEFAULT') && (
                                <p className={styles.inlineHint} style={{ marginTop: 8, color: 'var(--text-dim)' }}>
                                  ⚠ This product has a DEFAULT variant — configure a size group to replace it.
                                </p>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}"""

content = content.replace(old_expanded, new_expanded)
open(path, 'w').write(content)
print("InventoryPanel.tsx updated")
