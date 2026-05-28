import sys

path = sys.argv[1]
f = open(path)
content = f.read()
f.close()

# Replace the size selector section — group by size group, hide DEFAULT
old_size_selector = """            {/* Size selector */}
            {staged.product.variants.length > 0 && (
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
                  {/* If only DEFAULT variant exists */}
                  {staged.product.variants.every((v) => v.size === 'DEFAULT') && (
                    staged.product.variants.map((v) => (
                      <TouchableOpacity
                        key={v.id}
                        style={[styles.sizeChip, staged.selectedVariant?.id === v.id && styles.sizeChipSelected]}
                        onPress={() => handleSelectVariant(v)}
                      >
                        <Text style={[styles.sizeChipText, staged.selectedVariant?.id === v.id && styles.sizeChipTextSelected]}>
                          Default
                        </Text>
                      </TouchableOpacity>
                    ))
                  )}
                </View>
              </View>
            )}"""

new_size_selector = """            {/* Size selector — grouped by size group */}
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
            })()}"""

content = content.replace(old_size_selector, new_size_selector)
open(path, 'w').write(content)
print("CalculatorScreen.tsx updated")
