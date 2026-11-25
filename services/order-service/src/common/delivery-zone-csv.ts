import { parseDeliveryCsvRecords } from './delivery-station-csv';

const columns = ['carrier_code', 'county_code', 'town_name', 'rate_zone', 'branch_name', 'landmark_address', 'phone_number', 'transit_text'];
const zones = new Set(['LOCAL_OYUGIS', 'HIGHWAY_NEAR', 'CORRIDOR_MAJOR', 'COAST_LONG', 'REMOTE_UPCOUNTRY']);
export type ZoneImportRow = { line: number; carrierCode: string; countyCode: string; town: string; rateZone: string; name: string; landmark: string; phone: string | null; transitText: string };
export function parseZoneCsv(csv: string): ZoneImportRow[] {
  const seen = new Set<string>(); const towns = new Map<string, string>(); const routes = new Map<string, string>();
  return parseDeliveryCsvRecords(csv, columns).map(({ fields, line }) => {
    if (fields.length !== 8) throw new Error(`Expected eight fields at line ${line}`);
    const [carrierCode, countyCode, town, rateZone, name, landmark, phone, transitText] = fields.map((s) => s.trim());
    if (!/^[A-Z][A-Z0-9_]{1,63}$/.test(carrierCode) || !/^\d{3}$/.test(countyCode) || !town || town.length > 120 || !zones.has(rateZone) || !name || name.length > 160 || !landmark || landmark.length > 300 || !transitText || transitText.length > 120 || [town, name, landmark, transitText].some((v) => /[\x00-\x1f\x7f]/.test(v))) throw new Error(`Invalid zone import data at line ${line}`);
    if (phone && (!/^\+?[0-9 ()-]{5,25}$/.test(phone) || phone.replace(/\D/g, '').length < 6)) throw new Error(`Invalid desk phone at line ${line}`);
    const townKey = `${countyCode}:${town.toLowerCase()}`; const routeKey = `${carrierCode}:${townKey}`; const stationKey = `${routeKey}:${name.toLowerCase()}`;
    if (seen.has(stationKey)) throw new Error(`Duplicate station at line ${line}`);
    if (towns.has(townKey) && towns.get(townKey) !== rateZone) throw new Error(`Conflicting town zones at line ${line}`);
    if (routes.has(routeKey) && routes.get(routeKey) !== transitText) throw new Error(`Conflicting route transit text at line ${line}`);
    seen.add(stationKey); towns.set(townKey, rateZone); routes.set(routeKey, transitText);
    return { line, carrierCode, countyCode, town, rateZone, name, landmark, phone: phone || null, transitText };
  });
}
