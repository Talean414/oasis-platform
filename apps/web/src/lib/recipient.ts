export type RecipientDetails = { fullName: string; phone: string; addressNote: string };

// Preview validation only. Any future order endpoint must independently
// validate all recipient details; client checks are never authoritative.
export function validateRecipient(input: RecipientDetails): RecipientDetails {
  const fullName = input.fullName.trim();
  if (fullName.length < 2 || fullName.length > 120) throw new Error('Enter the recipient’s full name (2–120 characters).');
  const addressNote = input.addressNote.trim();
  if (addressNote.length > 300) throw new Error('The address or landmark note must be 300 characters or fewer.');
  let phone = input.phone.trim().replace(/[\s-]/g, '');
  if (phone.startsWith('+')) phone = phone.slice(1);
  if (phone.startsWith('0')) phone = `254${phone.slice(1)}`;
  else if (phone.startsWith('7') || phone.startsWith('1')) phone = `254${phone}`;
  if (!/^254[17]\d{8}$/.test(phone)) throw new Error('Enter an active Kenyan mobile number, for example 0712 345 678.');
  return { fullName, phone, addressNote };
}
