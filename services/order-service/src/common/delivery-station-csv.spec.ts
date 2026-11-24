import { parseStationCsv } from './delivery-station-csv';
const header = 'carrier_code,county,town,branch_name,landmark,phone\n';
describe('station CSV', () => {
  it('parses BOM, quoted commas, escaped quotes and CRLF', () => {
    const rows = parseStationCsv(`\ufeff${header}BUS,043,Oyugis Town,"Main, Stage","Near ""shop""",0115 590119\r\n`);
    expect(rows).toMatchObject([{ line: 2, name: 'Main, Stage', landmark: 'Near "shop"', phone: '0115 590119' }]);
  });
  it('rejects unknown headers, malformed quotes, duplicates, phone and excess fields', () => {
    for (const csv of ['x,y\n1,2', `${header}BUS,043,Oyugis Town,"unclosed,a,1`, `${header}BUS,043,Oyugis Town,Station,Landmark,nope`, `${header}BUS,043,Oyugis Town,Station,Landmark,\nBUS,043,Oyugis Town,station,Landmark,`, `${header}BUS,043,Oyugis Town,Station,Landmark,,extra`]) expect(() => parseStationCsv(csv)).toThrow();
  });
});
