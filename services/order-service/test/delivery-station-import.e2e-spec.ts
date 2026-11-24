import { randomUUID } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../src/prisma/prisma.service';
import { DeliveryStationImportService } from '../src/modules/delivery/delivery-station-import.service';

describe('station CSV import (real Postgres)', () => {
  let db: PrismaService; let importer: DeliveryStationImportService;
  const carrier = randomUUID(); const code = `TEST_${carrier.replace(/-/g, '').toUpperCase()}`;
  const header = 'carrier_code,county,town,branch_name,landmark,phone\n';
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('A test database is required');
    db = new PrismaService({ get: (k: string) => k === 'DATABASE_URL' ? url : undefined } as ConfigService); await db.$connect();
    importer = new DeliveryStationImportService(db);
    await db.$executeRaw`INSERT INTO "delivery_carriers" ("id", "code", "name", "type", "trackingMode") VALUES (${carrier}::uuid, ${code}, 'Test carrier', 'BUS_PARCEL', 'RECEIPT_PHOTO')`;
  });
  afterAll(async () => {
    await db.$executeRaw`DELETE FROM "delivery_station_import_audit" WHERE "actor"=${code}`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_stations" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carriers" WHERE "id"=${carrier}::uuid`;
    await db.$disconnect();
  });
  it('previews without writes, creates inactive stations and audits changes', async () => {
    const csv = `${header}${code},043,Oyugis Town,Test station,"Near, market",0115590119`;
    const preview = await importer.import({ csv, dryRun: true, actor: code });
    expect(preview).toMatchObject({ created: 1, updated: 0, dryRun: true });
    expect(await db.$queryRaw<any[]>`SELECT "id" FROM "delivery_carrier_stations" WHERE "carrierId"=${carrier}::uuid`).toHaveLength(0);
    expect(await importer.import({ csv, dryRun: false, actor: code, previewHash: preview.previewHash })).toMatchObject({ created: 1, updated: 0 });
    const stations = await db.$queryRaw<any[]>`SELECT "id", "active", "landmark" FROM "delivery_carrier_stations" WHERE "carrierId"=${carrier}::uuid`;
    expect(stations).toHaveLength(1); expect(stations[0]).toMatchObject({ active: false, landmark: 'Near, market' });
    expect(await db.$queryRaw<any[]>`SELECT * FROM "delivery_route_stations" WHERE "stationId"=${stations[0].id}::uuid`).toHaveLength(0);
    const audit = await db.$queryRaw<any[]>`SELECT "actor", "changes" FROM "delivery_station_import_audit" WHERE "actor"=${code}`;
    expect(audit).toHaveLength(1); expect(audit[0].changes[0]).toMatchObject({ action: 'CREATE', stationId: stations[0].id });
  });
  it('rejects invalid rows atomically and preserves activation on updates', async () => {
    const bad = `${header}${code},Homa Bay,Oyugis Town,Test station,Changed,\n${code},043,Unknown town,Other,Market,`;
    await expect(importer.import({ csv: bad, dryRun: false, actor: code, previewHash: '0'.repeat(64) })).rejects.toThrow('Unknown or ambiguous');
    let stations = await db.$queryRaw<any[]>`SELECT "landmark", "active" FROM "delivery_carrier_stations" WHERE "carrierId"=${carrier}::uuid`;
    expect(stations[0]).toMatchObject({ landmark: 'Near, market', active: false });
    await db.$executeRaw`UPDATE "delivery_carrier_stations" SET "active"=true WHERE "carrierId"=${carrier}::uuid`;
    const csv = `${header}${code},Homa Bay,Oyugis Town,TEST STATION,Updated,020 1234567`;
    const preview = await importer.import({ csv, dryRun: true, actor: code });
    await db.$executeRaw`UPDATE "delivery_carrier_stations" SET "landmark"='Changed concurrently' WHERE "carrierId"=${carrier}::uuid`;
    await expect(importer.import({ csv, dryRun: false, actor: code, previewHash: preview.previewHash })).rejects.toThrow('preview the import again');
    const fresh = await importer.import({ csv, dryRun: true, actor: code });
    expect(await importer.import({ csv, dryRun: false, actor: code, previewHash: fresh.previewHash })).toMatchObject({ created: 0, updated: 1 });
    stations = await db.$queryRaw<any[]>`SELECT "landmark", "phone", "active" FROM "delivery_carrier_stations" WHERE "carrierId"=${carrier}::uuid`;
    expect(stations[0]).toMatchObject({ landmark: 'Updated', phone: '020 1234567', active: true });
  });
});
