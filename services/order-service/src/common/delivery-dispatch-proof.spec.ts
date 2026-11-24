import { validateDispatchProof } from './delivery-dispatch-proof';
const image = 'a1b80000-0000-4000-8000-000000000001';
describe('unwired delivery dispatch proof validator', () => {
  it('requires a vehicle plate, Kenyan phone, image asset ID and actual cost for shuttle handoff', () => {
    const proof = { mode: 'DRIVER_HANDOFF', vehiclePlate: 'kdg 412x', driverPhone: '0712 345 678', photoAssetId: image, actualCostCents: 15000 };
    expect(validateDispatchProof(proof)).toMatchObject({ vehiclePlate: 'KDG412X', driverPhone: '254712345678' });
    for (const patch of [{ vehiclePlate: 'fake' }, { driverPhone: '123' }, { photoAssetId: null }, { actualCostCents: -1 }]) expect(() => validateDispatchProof({ ...proof, ...patch })).toThrow();
  });
  it('requires a private asset identifier for bus receipts and a reference for waybills', () => {
    expect(validateDispatchProof({ mode: 'RECEIPT_PHOTO', photoAssetId: image, reference: null, actualCostCents: 0 })).toBeDefined();
    expect(() => validateDispatchProof({ mode: 'RECEIPT_PHOTO', photoAssetId: 'https://example.com/public.jpg', reference: null, actualCostCents: 0 })).toThrow();
    expect(() => validateDispatchProof({ mode: 'WAYBILL', reference: '', actualCostCents: 100 })).toThrow();
    expect(validateDispatchProof({ mode: 'WAYBILL', reference: 'WB-123', actualCostCents: 100 })).toBeDefined();
  });
});
