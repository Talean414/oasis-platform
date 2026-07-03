import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ProductResult } from '../services/employee.service';
import { colors, fontSize, radii, spacing } from '../theme';
import { Input } from './Input';

interface SearchPanelProps {
  query: string;
  onQueryChange: (text: string) => void;
  searching: boolean;
  results: ProductResult[];
  onSelectProduct: (product: ProductResult) => void;
}

export function SearchPanel({ query, onQueryChange, searching, results, onSelectProduct }: SearchPanelProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Add item</Text>
      <View style={styles.searchWrap}>
        <Input
          style={styles.searchInput}
          placeholder="Search product e.g. TN190"
          value={query}
          onChangeText={onQueryChange}
          autoCorrect={false}
        />
        {searching && <ActivityIndicator color={colors.accent} style={{ marginRight: spacing.md }} />}
      </View>
      {results.length > 0 && (
        <View style={styles.dropdown}>
          {results.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.dropdownItem}
              onPress={() => onSelectProduct(item)}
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
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm + 2 },
  sectionLabel: {
    color: colors.textDim,
    fontSize: fontSize.label,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, borderWidth: 0, backgroundColor: 'transparent' },
  dropdown: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingHorizontal: spacing.lg - 2,
    paddingVertical: spacing.md - 1,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md - 2,
  },
  dropdownSku: { color: colors.accent, fontSize: fontSize.label, fontWeight: '700', letterSpacing: 0.5, minWidth: 56 },
  dropdownName: { color: colors.text, fontSize: fontSize.bodyLg - 1, flex: 1 },
  dropdownSizes: { color: colors.textDim, fontSize: fontSize.label },
});
