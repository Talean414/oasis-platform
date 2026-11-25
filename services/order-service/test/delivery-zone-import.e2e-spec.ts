import { randomUUID } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../src/prisma/prisma.service';
import { DeliveryZoneImportService } from '../src/modules/delivery/delivery-zone-import.service';
import { DeliveryZoneCardsService } from '../src/modules/delivery/delivery-zone-cards.service';
import { DeliveryRouteEngineService } from '../src/modules/delivery/delivery-route-engine.service';
import { DeliveryStationOptionsService } from '../src/modules/delivery/delivery-station-options.service';

describe('zone route import (real Postgres)', () => {
  let db: PrismaService; let importer: DeliveryZoneImportService; let originalOrigin: boolean;
  const carrier = randomUUID(); const code = `TEST_${carrier.replace(/-/g, '').toUpperCase()}`; const town = `Test Town ${carrier}`;
  const header = 'carrier_code,county_code,town_name,rate_zone,branch_name,landmark_address,phone_number,transit_text\n';
  const csv = `${header}${code},043,${town},HIGHWAY_NEAR,Stage,"Market, north",0115590119,Same day\n${code},043,${town},HIGHWAY_NEAR,Office,Market,,Same day`;
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL; if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('A test database is required');
    db = new PrismaService({ get: (key: string) => key === 'DATABASE_URL' ? url : undefined } as ConfigService); await db.$connect();
    importer = new DeliveryZoneImportService(db);
    const origin = await db.$queryRaw<{ active: boolean }[]>`SELECT "active" FROM "delivery_locations" WHERE "slug"='oyugis-town'`; originalOrigin = origin[0].active;
    await db.$executeRaw`INSERT INTO "delivery_carriers" ("id", "code", "name", "type", "trackingMode") VALUES (${carrier}::uuid, ${code}, 'Test import', 'STAGE_SHUTTLE', 'DRIVER_HANDOFF')`;
  });
  afterAll(async () => {
    await db.$executeRaw`DELETE FROM "delivery_station_import_audit" WHERE "actor"=${code}`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_audit" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_route_status_audit" WHERE "routeId" IN (SELECT "id" FROM "delivery_carrier_routes" WHERE "carrierId"=${carrier}::uuid)`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_zone_rate_audit" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_zone_rates" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_zone_rate_cards" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_station_service_audit" WHERE "stationId" IN (SELECT "id" FROM "delivery_carrier_stations" WHERE "carrierId"=${carrier}::uuid)`;
    await db.$executeRaw`DELETE FROM "delivery_route_stations" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_stations" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_routes" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carriers" WHERE "id"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_locations" WHERE "name"=${town}`;
    await db.$executeRaw`UPDATE "delivery_locations" SET "active"=${originalOrigin} WHERE "slug"='oyugis-town'`;
    await db.$disconnect();
  });
  it('previews and applies atomically, without enabling carrier or inventing rates', async () => {
    const preview = await importer.import({ csv, dryRun: true, actor: code });
    expect(preview.rows).toHaveLength(2); expect(preview.rows[0]).toMatchObject({ hasRates: false, carrier: { active: false } });
    expect(await db.$queryRaw<any[]>`SELECT "id" FROM "delivery_locations" WHERE "name"=${town}`).toHaveLength(0);
    await importer.import({ csv, dryRun: false, actor: code, previewHash: preview.previewHash });
    const locations = await db.$queryRaw<{ id: string; rateZone: string; active: boolean }[]>`SELECT "id", "rateZone", "active" FROM "delivery_locations" WHERE "name"=${town}`;
    expect(locations).toHaveLength(1); expect(locations[0]).toMatchObject({ rateZone: 'HIGHWAY_NEAR', active: true });
    expect(await db.$queryRaw<any[]>`SELECT "id" FROM "delivery_carrier_routes" WHERE "carrierId"=${carrier}::uuid AND "active"=true`).toHaveLength(1);
    expect(await db.$queryRaw<any[]>`SELECT "stationId" FROM "delivery_route_stations" WHERE "carrierId"=${carrier}::uuid`).toHaveLength(2);
    const engine = new DeliveryRouteEngineService(db); expect((await engine.listLocations()).some((l) => l.locationId === locations[0].id)).toBe(false);
    const cards = new DeliveryZoneCardsService(db);
    await cards.replace(carrier, 'HIGHWAY_NEAR', { version: 0, actor: code, rates: [{ minWeightGrams: 1, maxWeightGrams: 5000, includedWeightGrams: 5000, baseFeeCents: 15000, extraKgFeeCents: 2000, packagingFeeCents: 3000 }] });
    await cards.setCarrierActive(carrier, { active: true, version: 0, actor: code });
    expect((await engine.listLocations()).some((l) => l.locationId === locations[0].id)).toBe(true);
    const available = await engine.listStations(locations[0].id);
    expect(available).toHaveLength(2);
    const stationOptions = new DeliveryStationOptionsService(db);
    const stationId = available[0].stationId;
    await expect(stationOptions.update(stationId, { active: true, supportsPickup: false, supportsDoor: false, version: 0, actor: code })).rejects.toThrow();
    await expect(stationOptions.update(stationId, { active: true, supportsPickup: true, supportsDoor: true, version: 0, actor: code })).rejects.toThrow();
    await expect(db.$executeRaw`UPDATE "delivery_carrier_stations" SET "supportsDoor"=true WHERE "id"=${stationId}::uuid`).rejects.toThrow();
    const updates = await Promise.allSettled([
      stationOptions.update(stationId, { active: false, supportsPickup: true, supportsDoor: false, version: 0, actor: code }),
      stationOptions.update(stationId, { active: false, supportsPickup: true, supportsDoor: false, version: 0, actor: code }),
    ]);
    expect(updates.filter((x) => x.status === 'fulfilled')).toHaveLength(1);
    await expect(cards.estimate({ routeId: available[0].routeId, stationId, fulfilment: 'DOOR', items: [{ weightGrams: 650, lengthCm: 20, widthCm: 15, heightCm: 10, quantity: 1 }] })).rejects.toThrow();
    await stationOptions.update(stationId, { active: true, supportsPickup: true, supportsDoor: false, version: 1, actor: code });
    expect(await db.$queryRaw<any[]>`SELECT "version" FROM "delivery_station_service_audit" WHERE "stationId"=${stationId}::uuid ORDER BY "version"`).toEqual([{ version: 1 }, { version: 2 }]);
    const routes = await db.$queryRaw<{ id: string }[]>`SELECT "id" FROM "delivery_carrier_routes" WHERE "carrierId"=${carrier}::uuid`;
    expect(await engine.setRouteActive(routes[0].id, { active: false, version: 0, actor: code })).toMatchObject({ active: false, version: 1 });
    expect((await engine.listLocations()).some((l) => l.locationId === locations[0].id)).toBe(false);
    await expect(engine.setRouteActive(routes[0].id, { active: true, version: 0, actor: code })).rejects.toThrow('Route changed');
    const again = await importer.import({ csv, dryRun: true, actor: code });
    await importer.import({ csv, dryRun: false, actor: code, previewHash: again.previewHash });
    const statuses = await db.$queryRaw<{ active: boolean; statusVersion: number }[]>`SELECT "active", "statusVersion" FROM "delivery_carrier_routes" WHERE "id"=${routes[0].id}::uuid`;
    expect(statuses[0]).toEqual({ active: true, statusVersion: 2 });
  });
  it('requires a fresh preview and rejects an existing town zone conflict', async () => {
    const preview = await importer.import({ csv, dryRun: true, actor: code });
    await db.$executeRaw`UPDATE "delivery_carrier_stations" SET "landmark"='Changed' WHERE "carrierId"=${carrier}::uuid AND "name"='Stage'`;
    await expect(importer.import({ csv, dryRun: false, actor: code, previewHash: preview.previewHash })).rejects.toThrow('preview the import again');
    const stations = await db.$queryRaw<{ landmark: string }[]>`SELECT "landmark" FROM "delivery_carrier_stations" WHERE "carrierId"=${carrier}::uuid AND "name"='Stage'`;
    expect(stations[0].landmark).toBe('Changed');
    await expect(importer.import({ csv: csv.replaceAll('HIGHWAY_NEAR', 'COAST_LONG'), dryRun: true, actor: code })).rejects.toThrow('different zone');
  });
});
