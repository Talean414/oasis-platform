import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProductResult, ProductVariant, StockLevel } from '../services/employee.service';
import { useSettingsStore } from '../store/settings.store';
import { colors, fontSize, getAccent, getFontSize, gridCellWidths, gridInputWidths, radii, spacing } from '../theme';
import { Input } from './Input';

interface SizeGroupLike {
  id: string;
  name: string;
  variants: ProductVariant[];
}

interface SizeQuantityGridProps {
  product: ProductResult;
  quantities: Record<string, string>;
  onChangeQuantity: (variantId: string, value: string) => void;
  // Advisory only — the real stock check happens server-side at order time.
  // Absent entries (still loading, or no shelf row) render no dot.
  stockByVariant?: Record<string, StockLevel>;
}

const stockDotColor: Record<StockLevel, string> = {
  green: colors.green,
  amber: colors.amber,
  red: colors.red,
};

function sortBySize(variants: ProductVariant[]): ProductVariant[] {
  return [...variants].sort((a, b) => parseFloat(a.size) - parseFloat(b.size));
}

// Lets an employee enter a quantity for as many sizes as they need in one
// screen, instead of selecting one size, typing a quantity, tapping "add",
// and repeating per size — that loop is what made ordering across a size
// run (e.g. 36-41) feel like N separate operations instead of one.
//
// A product with several size groups (e.g. MEDIUM 36-41 + LARGE 40-45) used
// to render every group fully expanded at once, which got long and noisy
// fast. Groups now collapse to a one-line header — tapping one expands it —
// but every group still feeds the same single quantities map/batch-add, so
// this is purely a display grouping, not separate orders.
export function SizeQuantityGrid({ product, quantities, onChangeQuantity, stockByVariant }: SizeQuantityGridProps) {
  const gridDensity = useSettingsStore((s) => s.gridDensity);
  const accentTheme = useSettingsStore((s) => s.accentTheme);
  const fontScale = useSettingsStore((s) => s.fontScale);
  const cellWidth = gridCellWidths[gridDensity];
  const inputWidth = gridInputWidths[gridDensity];
  const accent = getAccent(accentTheme);
  const fs = getFontSize(fontScale);
  const hasRealSizes = product.variants.some((v) => v.size !== 'DEFAULT');

  const groups: SizeGroupLike[] =
    product.sizeGroups && product.sizeGroups.length > 0
      ? product.sizeGroups.map((g) => ({ id: g.id, name: g.name, variants: g.variants }))
      : [{ id: 'default', name: 'Size', variants: product.variants.filter((v) => v.size !== 'DEFAULT') }];

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // Reset to "first group open" whenever a different product is staged —
  // otherwise a collapsed state from the last product would carry over.
  useEffect(() => {
    setExpanded(groups.length > 0 ? { [groups[0].id]: true } : {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  function toggleGroup(groupId: string) {
    setExpanded((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  }

  if (!hasRealSizes) {
    return (
      <Text style={[styles.groupLabel, { color: colors.amber }]}>
        No sizes configured — contact admin
      </Text>
    );
  }

  return (
    <View style={{ gap: spacing.sm }}>
      {groups.map((group) => {
        const sizes = sortBySize(group.variants);
        const filledCount = sizes.filter((v) => {
          const qty = quantities[v.id];
          return !!qty && parseInt(qty, 10) > 0;
        }).length;
        const canToggle = groups.length > 1;
        const isExpanded = !canToggle || !!expanded[group.id];

        return (
          <View key={group.id} style={canToggle ? styles.groupCard : undefined}>
            <TouchableOpacity
              style={styles.groupHeader}
              onPress={() => canToggle && toggleGroup(group.id)}
              activeOpacity={canToggle ? 0.7 : 1}
              disabled={!canToggle}
            >
              {canToggle && <Text style={styles.chevron}>{isExpanded ? '▾' : '▸'}</Text>}
              <Text style={[styles.groupLabel, { fontSize: fs.label }]}>
                {group.name} · {sizes.length} {sizes.length === 1 ? 'size' : 'sizes'}
              </Text>
              {filledCount > 0 && (
                <Text style={[styles.groupFilledBadge, { color: accent.accent }]}>
                  {filledCount} selected
                </Text>
              )}
            </TouchableOpacity>

            {isExpanded && (
              <View style={styles.grid}>
                {sizes.map((v) => {
                  const qty = quantities[v.id] ?? '';
                  const active = !!qty && parseInt(qty, 10) > 0;
                  const stockLevel = stockByVariant?.[v.id];
                  return (
                    <View
                      key={v.id}
                      style={[
                        styles.sizeCard,
                        { width: cellWidth },
                        active && { borderColor: accent.accentBorder, backgroundColor: accent.accentDim },
                      ]}
                    >
                      {stockLevel && (
                        <View style={[styles.stockDot, { backgroundColor: stockDotColor[stockLevel] }]} />
                      )}
                      <Text style={[styles.sizeLabel, { fontSize: fs.bodyLg }, active && { color: accent.accent }]}>{v.size}</Text>
                      <Input
                        size="sm"
                        style={[styles.qtyInput, { width: inputWidth, fontSize: fs.body }]}
                        keyboardType="number-pad"
                        placeholder="0"
                        value={qty}
                        onChangeText={(text) => onChangeQuantity(v.id, text.replace(/[^0-9]/g, ''))}
                      />
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  groupCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm + 2,
  },
  groupHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs + 2 },
  chevron: { color: colors.textDim, fontSize: fontSize.body, width: 12 },
  groupFilledBadge: { fontSize: fontSize.caption - 1, fontWeight: '700', marginLeft: 'auto' },
  groupLabel: {
    color: colors.textDim,
    fontSize: fontSize.label,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.sm },
  sizeCard: {
    borderRadius: radii.md,
    backgroundColor: colors.surfaceHigh,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: 6,
  },
  stockDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  sizeLabel: { color: colors.textMid, fontSize: fontSize.bodyLg, fontWeight: '700' },
  qtyInput: {
    width: 48,
    textAlign: 'center',
    paddingVertical: 6,
    paddingHorizontal: 0,
  },
});
