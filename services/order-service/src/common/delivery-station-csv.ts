export type StationImportRow = { line: number; carrierCode: string; county: string; town: string; name: string; landmark: string; phone: string | null };
const columns = ['carrier_code', 'county', 'town', 'branch_name', 'landmark', 'phone'];

/** Strict CSV with quoted fields, escaped quotes and embedded line breaks. */
export function parseDeliveryCsvRecords(csv: string, expectedColumns: string[]): { fields: string[]; line: number }[] {
  if (Buffer.byteLength(csv, 'utf8') > 256_000 || csv.includes('\0')) throw new Error('CSV file is too large or invalid');
  const records: { fields: string[]; line: number }[] = [];
  let fields: string[] = []; let value = ''; let quoted = false; let closed = false; let line = 1; let start = 1;
  const pushField = () => { fields.push(value); value = ''; closed = false; };
  const pushRecord = () => { pushField(); if (fields.some((f) => f.trim())) records.push({ fields, line: start }); fields = []; start = line; };
  const text = csv.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') { if (text[i + 1] === '"') { value += '"'; i++; } else { quoted = false; closed = true; } }
      else { value += c; if (c === '\n') line++; }
    } else if (c === '"') {
      if (value !== '' || closed) throw new Error(`Invalid CSV quoting at line ${line}`);
      quoted = true;
    } else if (c === ',') pushField();
    else if (c === '\n') { line++; pushRecord(); start = line; }
    else { if (closed || c === '\r') throw new Error(`Invalid CSV formatting at line ${line}`); value += c; }
  }
  if (quoted) throw new Error('Unclosed CSV quote');
  if (fields.length || value || closed) pushRecord();
  if (!records.length || records[0].fields.map((v) => v.trim().toLowerCase()).join(',') !== expectedColumns.join(',')) throw new Error(`CSV header must be: ${expectedColumns.join(',')}`);
  if (records.length < 2 || records.length > 501) throw new Error('CSV must contain between 1 and 500 rows');
  return records.slice(1);
}

export function parseStationCsv(csv: string): StationImportRow[] {
  const records = parseDeliveryCsvRecords(csv, columns);
  const seen = new Set<string>();
  return records.map(({ fields: f, line: rowLine }) => {
    if (f.length !== 6) throw new Error(`Expected six fields at line ${rowLine}`);
    const [carrierCode, county, town, name, landmark, rawPhone] = f.map((s) => s.trim());
    if (!/^[A-Z][A-Z0-9_]{1,63}$/.test(carrierCode) || !county || county.length > 100 || !town || town.length > 120 || !name || name.length > 160 || !landmark || landmark.length > 300 || [county, town, name, landmark].some((s) => /[\x00-\x1f\x7f]/.test(s))) throw new Error(`Invalid station data at line ${rowLine}`);
    let phone: string | null = null;
    if (rawPhone) {
      if (!/^\+?[0-9 ()-]{5,25}$/.test(rawPhone) || rawPhone.replace(/\D/g, '').length < 6) throw new Error(`Invalid desk phone at line ${rowLine}`);
      phone = rawPhone;
    }
    const key = [carrierCode, county, town, name].map((s) => s.toLowerCase()).join('\0');
    if (seen.has(key)) throw new Error(`Duplicate station at line ${rowLine}`);
    seen.add(key);
    return { line: rowLine, carrierCode, county, town, name, landmark, phone };
  });
}
