import { randomUUID } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../src/prisma/prisma.service';
import { DeliveryZoneCardsService } from '../src/modules/delivery/delivery-zone-cards.service';
import { DeliveryRouteEngineService } from '../src/modules/delivery/delivery-route-engine.service';

describe('unregistered route engine (real Postgres)', () => {
  let db: PrismaService; let engine: DeliveryRouteEngineService; let origin: string; let originalActive: boolean;
  const carrier = randomUUID(); const destination = randomUUID(); const station = randomUUID(); const route = randomUUID();
  const tier = { minWeightGrams: 1000, maxWeightGrams: 5000, baseFeeCents: 30000, extraKgFeeCents: 5000, packagingFeeCents: 5000 };
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('A test database is required');
    db = new PrismaService({ get: (k: string) => k === 'DATABASE_URL' ? url : undefined } as ConfigService); await db.$connect(); engine = new DeliveryRouteEngineService(db);
    const origins = await db.$queryRaw<{ id: string; active: boolean }[]>`SELECT "id", "active" FROM "delivery_locations" WHERE "slug"='oyugis-town'`; origin = origins[0].id; originalActive = origins[0].active;
    await db.$executeRaw`UPDATE "delivery_locations" SET "active"=true WHERE "id"=${origin}::uuid`;
    await db.$executeRaw`INSERT INTO "delivery_locations" ("id", "countyId", "name", "slug", "active", "rateZone") VALUES (${destination}::uuid, 43, ${`Test ${destination}`}, ${`test-${destination}`}, true, 'HIGHWAY_NEAR')`;
    await db.$executeRaw`INSERT INTO "delivery_carriers" ("id", "code", "name", "type", "trackingMode", "active") VALUES (${carrier}::uuid, ${`TEST_${carrier.replace(/-/g, '').toUpperCase()}`}, 'Test carrier', 'BUS_PARCEL', 'RECEIPT_PHOTO', true)`;
    await db.$executeRaw`INSERT INTO "delivery_carrier_routes" ("id", "carrierId", "originLocationId", "destinationLocationId", "transitText", "feederFeeCents", "active") VALUES (${route}::uuid, ${carrier}::uuid, ${origin}::uuid, ${destination}::uuid, 'Test transit', 10000, true)`;
    await db.$executeRaw`INSERT INTO "delivery_carrier_stations" ("id", "carrierId", "locationId", "name", "landmark", "supportsDoor", "active") VALUES (${station}::uuid, ${carrier}::uuid, ${destination}::uuid, 'Test station', 'Test landmark', false, true)`;
    await db.$executeRaw`INSERT INTO "delivery_route_stations" ("routeId", "stationId", "carrierId", "destinationLocationId") VALUES (${route}::uuid, ${station}::uuid, ${carrier}::uuid, ${destination}::uuid)`;
    await new DeliveryZoneCardsService(db).replace(carrier, 'HIGHWAY_NEAR', { version: 0, actor: 'test', rates: [{ minWeightGrams: 1, maxWeightGrams: 5000, includedWeightGrams: 5000, baseFeeCents: 15000, extraKgFeeCents: 2000, packagingFeeCents: 3000 }] });
  });
  afterAll(async () => {
    await db.$executeRaw`DELETE FROM "delivery_carrier_zone_rate_audit" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_zone_rates" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_zone_rate_cards" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_route_rate_audit" WHERE "routeId"=${route}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_route_rates" WHERE "routeId"=${route}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_route_stations" WHERE "routeId"=${route}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_stations" WHERE "id"=${station}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_routes" WHERE "id"=${route}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carriers" WHERE "id"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_locations" WHERE "id"=${destination}::uuid`;
    await db.$executeRaw`UPDATE "delivery_locations" SET "active"=${originalActive} WHERE "id"=${origin}::uuid`;
    await db.$disconnect();
  });
  it('rejects overlapping cards and saves one concurrent edit with an audit record', async () => {
    await expect(engine.replaceRates(route, { version: 0, actor: 'test', rates: [tier, { ...tier, minWeightGrams: 5000, maxWeightGrams: null }] })).rejects.toThrow('Overlapping');
    const attempts = await Promise.allSettled([engine.replaceRates(route, { version: 0, actor: 'test-a', rates: [tier] }), engine.replaceRates(route, { version: 0, actor: 'test-b', rates: [tier] })]);
    expect(attempts.filter((r) => r.status === 'fulfilled')).toHaveLength(1);
    const audits = await db.$queryRaw<{ version: number }[]>`SELECT "version" FROM "delivery_route_rate_audit" WHERE "routeId"=${route}::uuid`;
    expect(audits).toEqual([{ version: 1 }]);
  });
  it('only exposes configured active destinations and computes transparent fee components', async () => {
    expect(await engine.listLocations()).toEqual(expect.arrayContaining([expect.objectContaining({ countyCode: '043', locationId: destination })]));
    expect(await engine.listStations(destination)).toEqual([expect.objectContaining({ routeId: route, stationId: station, carrierName: 'Test carrier' })]);
    expect((await engine.listRateCards()).items).toEqual(expect.arrayContaining([expect.objectContaining({ id: route, rateVersion: 1, rates: [tier] })]));
    const zoneQuote = await new DeliveryZoneCardsService(db).estimate({ routeId: route, stationId: station, fulfilment: 'PICKUP', items: [{ weightGrams: 650, lengthCm: 20, widthCm: 15, heightCm: 10, quantity: 1 }] });
    expect(zoneQuote).toMatchObject({ billableWeightGrams: 1000, totalCents: 18000, carrierFeeCents: 15000, packagingFeeCents: 3000 });
    const quote = await engine.estimate({ routeId: route, stationId: station, fulfilment: 'PICKUP', billableWeightGrams: 2001 });
    expect(quote).toMatchObject({ carrierFeeCents: 40000, feederFeeCents: 10000, packagingFeeCents: 5000, totalCents: 55000, rateVersion: 1 });
    await expect(new DeliveryZoneCardsService(db).estimate({ routeId: route, stationId: station, fulfilment: 'DOOR', items: [{ weightGrams: 650, lengthCm: 20, widthCm: 15, heightCm: 10, quantity: 1 }] })).rejects.toThrow();
    await expect(new DeliveryZoneCardsService(db).estimate({ routeId: route, stationId: station, fulfilment: 'PICKUP', items: [{ weightGrams: 650, lengthCm: null, widthCm: 15, heightCm: 10, quantity: 1 }] })).rejects.toThrow();
    await expect(engine.estimate({ routeId: route, stationId: station, fulfilment: 'DOOR', billableWeightGrams: 2001 })).rejects.toThrow();
    await expect(engine.estimate({ routeId: route, stationId: station, fulfilment: 'PICKUP', billableWeightGrams: 5001 })).rejects.toThrow();
    await db.$executeRaw`UPDATE "delivery_carrier_stations" SET "active"=false WHERE "id"=${station}::uuid`;
    expect((await engine.listLocations()).some((item) => item.locationId === destination)).toBe(false);
    await expect(engine.estimate({ routeId: route, stationId: station, fulfilment: 'PICKUP', billableWeightGrams: 2001 })).rejects.toThrow();
  });
});
