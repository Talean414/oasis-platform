import { parseZoneCsv } from './delivery-zone-csv';
const header = 'carrier_code,county_code,town_name,rate_zone,branch_name,landmark_address,phone_number,transit_text\n';
describe('zone route CSV', () => {
  it('parses sample columns and quoted comma', () => {
    expect(parseZoneCsv(`${header}ENA_COACH,047,Nairobi CBD,CORRIDOR_MAJOR,KPCU,"Haile Selassie, Ground Floor",0709832000,Same day`)[0]).toMatchObject({ carrierCode: 'ENA_COACH', countyCode: '047', rateZone: 'CORRIDOR_MAJOR', landmark: 'Haile Selassie, Ground Floor' });
  });
  it('rejects conflicting zones, route transit and duplicate stations', () => {
    const first = 'FARGO,047,Nairobi CBD,CORRIDOR_MAJOR,First,Street,,Next day';
    for (const second of ['FARGO,047,Nairobi CBD,HIGHWAY_NEAR,Other,Street,,Next day', 'FARGO,047,Nairobi CBD,CORRIDOR_MAJOR,Other,Street,,Same day', 'FARGO,047,Nairobi CBD,CORRIDOR_MAJOR,First,Street,,Next day']) expect(() => parseZoneCsv(`${header}${first}\n${second}`)).toThrow();
  });
});
