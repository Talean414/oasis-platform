// Unwired calculation for the proposed zone-rate engine. Product dimensions
// are required rather than silently assuming zero; availability, packing policy
// and the carrier's volumetric divisor still require operational verification.
export type DeliveryZoneWeightItem = { weightGrams: number; lengthCm: number; widthCm: number; heightCm: number; quantity: number };

export function deliveryZoneBillableWeight(items: DeliveryZoneWeightItem[], packagingTareGrams = 150) {
  if (!Array.isArray(items) || !items.length || items.length > 50 || !Number.isSafeInteger(packagingTareGrams) || packagingTareGrams < 0 || packagingTareGrams > 1_000_000) throw new Error('Invalid parcel contents');
  let actualWeightGrams = packagingTareGrams;
  let cubicCentimetres = 0;
  for (const item of items) {
    if (!item || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 99 || !Number.isSafeInteger(item.weightGrams) || item.weightGrams < 1 || item.weightGrams > 1_000_000 || [item.lengthCm, item.widthCm, item.heightCm].some((v) => !Number.isSafeInteger(v) || v < 1 || v > 10000)) throw new Error('Incomplete or invalid product packing information');
    const volume = item.lengthCm * item.widthCm * item.heightCm * item.quantity;
    actualWeightGrams += item.weightGrams * item.quantity;
    cubicCentimetres += volume;
    if (!Number.isSafeInteger(volume) || !Number.isSafeInteger(cubicCentimetres) || !Number.isSafeInteger(actualWeightGrams) || actualWeightGrams > 2147483647 || cubicCentimetres > 2147483647 * 5) throw new Error('Parcel exceeds supported weight');
  }
  // cm³ / 5000 kg = cm³ / 5 grams. Use ceiling to avoid underbilling.
  const volumetricWeightGrams = Math.ceil(cubicCentimetres / 5);
  const weight = Math.max(actualWeightGrams, volumetricWeightGrams);
  const billableWeightGrams = Math.ceil(weight / 500) * 500;
  if (!Number.isSafeInteger(billableWeightGrams) || billableWeightGrams > 2147483647) throw new Error('Parcel exceeds supported weight');
  return { actualWeightGrams, volumetricWeightGrams, billableWeightGrams };
}
