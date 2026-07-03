import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ProductResult, ProductVariant, StockLevel } from '../services/employee.service';
import { useSettingsStore } from '../store/settings.store';
import { colors, fontSize, getAccent, getFontSize, gridCellWidths, radii, spacing } from '../theme';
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
export function SizeQuantityGrid({ product, quantities, onChangeQuantity, stockByVariant }: SizeQuantityGridProps) {
  const gridDensity = useSettingsStore((s) => s.gridDensity);
  const accentTheme = useSettingsStore((s) => s.accentTheme);
  const fontScale = useSettingsStore((s) => s.fontScale);
  const cellWidth = gridCellWidths[gridDensity];
  const accent = getAccent(accentTheme);
  const fs = getFontSize(fontScale);
  const hasRealSizes = product.variants.some((v) => v.size !== 'DEFAULT');

  if (!hasRealSizes) {
    return (
      <Text style={[styles.groupLabel, { color: colors.amber }]}>
        No sizes configured — contact admin
      </Text>
    );
  }

  const groups: SizeGroupLike[] =
    product.sizeGroups && product.sizeGroups.length > 0
      ? product.sizeGroups.map((g) => ({ id: g.id, name: g.name, variants: g.variants }))
      : [{ id: 'default', name: 'Size', variants: product.variants.filter((v) => v.size !== 'DEFAULT') }];

  return (
    <View style={{ gap: spacing.md }}>
      {groups.map((group) => (
        <View key={group.id}>
          <Text style={styles.groupLabel}>{group.name}</Text>
          <View style={styles.grid}>
            {sortBySize(group.variants).map((v) => {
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
                    style={styles.qtyInput}
                    keyboardType="number-pad"
                    placeholder="0"
                    value={qty}
                    onChangeText={(text) => onChangeQuantity(v.id, text.replace(/[^0-9]/g, ''))}
                  />
                </View>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  groupLabel: {
    color: colors.textDim,
    fontSize: fontSize.label,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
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
