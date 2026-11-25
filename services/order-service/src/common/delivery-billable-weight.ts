// Unwired calculation for ONE packed parcel. Dimensions must describe the
// actual outer parcel, not an arbitrary sum of product dimensions; choosing a
// box for multiple items is a separate, not-yet-implemented packing problem.
// Carrier-specific divisors and packaging allowances must be confirmed before
// applying this to real quotes.
export function deliveryBillableWeight(input: {
  contentsWeightGrams: number;
  packagingTareGrams: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
}) {
  const values = [input.contentsWeightGrams, input.packagingTareGrams, input.lengthCm, input.widthCm, input.heightCm];
  if (values.some((n) => !Number.isSafeInteger(n)) || input.contentsWeightGrams <= 0 || input.packagingTareGrams < 0 || [input.lengthCm, input.widthCm, input.heightCm].some((n) => n <= 0 || n > 10000)) throw new Error('Invalid parcel dimensions or weight');
  const actualWeightGrams = input.contentsWeightGrams + input.packagingTareGrams;
  const cubicCentimetres = input.lengthCm * input.widthCm * input.heightCm;
  if (!Number.isSafeInteger(actualWeightGrams) || !Number.isSafeInteger(cubicCentimetres) || actualWeightGrams > 2147483647 || cubicCentimetres > 2147483647 * 5) throw new Error('Parcel dimensions or weight exceed supported range');
  // divisor 5000 cm³/kg => 5 cm³/gram; round up, never undercharge
  const volumetricWeightGrams = Math.ceil(cubicCentimetres / 5);
  return { actualWeightGrams, volumetricWeightGrams, billableWeightGrams: Math.max(actualWeightGrams, volumetricWeightGrams) };
}
