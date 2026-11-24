import { validateRecipient } from '../../../../../apps/web/src/lib/recipient';

describe('recipient details preview', () => {
  const base = { fullName: '  Jane Doe  ', phone: '0712 345 678', addressNote: ' Near station ' };
  it('normalizes a Kenyan mobile and trims the details', () => {
    expect(validateRecipient(base)).toEqual({ fullName: 'Jane Doe', phone: '254712345678', addressNote: 'Near station' });
    expect(validateRecipient({ ...base, phone: '+254 112 345 678' }).phone).toBe('254112345678');
  });
  it('rejects invalid names, phone numbers, and oversized notes', () => {
    expect(() => validateRecipient({ ...base, fullName: ' ' })).toThrow();
    expect(() => validateRecipient({ ...base, phone: '+14155552671' })).toThrow();
    expect(() => validateRecipient({ ...base, addressNote: 'x'.repeat(301) })).toThrow();
  });
});
