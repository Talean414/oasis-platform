import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ProductResult, ProductVariant } from '../services/employee.service';
import { colors, fontSize, radii, spacing } from '../theme';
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
}

function sortBySize(variants: ProductVariant[]): ProductVariant[] {
  return [...variants].sort((a, b) => parseFloat(a.size) - parseFloat(b.size));
}

// Lets an employee enter a quantity for as many sizes as they need in one
// screen, instead of selecting one size, typing a quantity, tapping "add",
// and repeating per size — that loop is what made ordering across a size
// run (e.g. 36-41) feel like N separate operations instead of one.
export function SizeQuantityGrid({ product, quantities, onChangeQuantity }: SizeQuantityGridProps) {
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
              return (
                <View key={v.id} style={[styles.sizeCard, active && styles.sizeCardActive]}>
                  <Text style={[styles.sizeLabel, active && styles.sizeLabelActive]}>{v.size}</Text>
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
    width: 68,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceHigh,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: 6,
  },
  sizeCardActive: { borderColor: colors.accentBorder, backgroundColor: colors.accentDim },
  sizeLabel: { color: colors.textMid, fontSize: fontSize.bodyLg, fontWeight: '700' },
  sizeLabelActive: { color: colors.accent },
  qtyInput: {
    width: 48,
    textAlign: 'center',
    paddingVertical: 6,
    paddingHorizontal: 0,
  },
});
