import { randomUUID } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../src/prisma/prisma.service';

describe('delivery geography foundation (real Postgres)', () => {
  let db: PrismaService;
  const carrierA = randomUUID(); const carrierB = randomUUID(); const route = randomUUID(); const station = randomUUID();
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('A test database is required');
    db = new PrismaService({ get: (k: string) => k === 'DATABASE_URL' ? url : undefined } as ConfigService); await db.$connect();
  });
  afterAll(async () => {
    await db.$executeRaw`DELETE FROM "delivery_route_stations" WHERE "routeId"=${route}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_stations" WHERE "id"=${station}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_routes" WHERE "id"=${route}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carriers" WHERE "id" IN (${carrierA}::uuid, ${carrierB}::uuid)`;
    await db.$disconnect();
  });
  it('has all counties and inactive geography, not assumed coverage', async () => {
    const counties = await db.$queryRaw<{ code: string; name: string }[]>`SELECT "code", "name" FROM "delivery_counties" ORDER BY "id"`;
    expect(counties).toHaveLength(47); expect(counties[42]).toEqual({ code: '043', name: 'Homa Bay' }); expect(counties[46]).toEqual({ code: '047', name: 'Nairobi' });
    const locations = await db.$queryRaw<{ name: string; active: boolean }[]>`SELECT l."name", l."active" FROM "delivery_locations" l JOIN "delivery_counties" c ON c."id"=l."countyId" WHERE c."code"='043'`;
    expect(locations.map((x) => x.name)).toEqual(expect.arrayContaining(['Oyugis Town', 'Kendu Bay', 'Homa Bay Town', 'Rodi Kopany', 'Ndhiwa', 'Mbita']));
    expect(locations.every((x) => !x.active)).toBe(true);
  });
  it('rejects route and station associations for different carriers', async () => {
    const towns = await db.$queryRaw<{ id: string; slug: string }[]>`SELECT "id", "slug" FROM "delivery_locations" WHERE "slug" IN ('oyugis-town','kendu-bay')`;
    const origin = towns.find((x) => x.slug === 'oyugis-town')!.id; const destination = towns.find((x) => x.slug === 'kendu-bay')!.id;
    await db.$executeRaw`INSERT INTO "delivery_carriers" ("id", "code", "name", "type", "trackingMode") VALUES (${carrierA}::uuid, ${`TEST_${carrierA.replace(/-/g, '').toUpperCase()}`}, 'Test A', 'BUS_PARCEL', 'RECEIPT_PHOTO'), (${carrierB}::uuid, ${`TEST_${carrierB.replace(/-/g, '').toUpperCase()}`}, 'Test B', 'BUS_PARCEL', 'RECEIPT_PHOTO')`;
    await db.$executeRaw`INSERT INTO "delivery_carrier_routes" ("id", "carrierId", "originLocationId", "destinationLocationId", "transitText") VALUES (${route}::uuid, ${carrierA}::uuid, ${origin}::uuid, ${destination}::uuid, 'Not verified')`;
    await db.$executeRaw`INSERT INTO "delivery_carrier_stations" ("id", "carrierId", "locationId", "name", "landmark") VALUES (${station}::uuid, ${carrierB}::uuid, ${destination}::uuid, 'Test station', 'Test landmark')`;
    await expect(db.$executeRaw`INSERT INTO "delivery_route_stations" ("routeId", "stationId", "carrierId", "destinationLocationId") VALUES (${route}::uuid, ${station}::uuid, ${carrierA}::uuid, ${destination}::uuid)`).rejects.toThrow();
    await db.$executeRaw`UPDATE "delivery_carrier_stations" SET "carrierId"=${carrierA}::uuid WHERE "id"=${station}::uuid`;
    await db.$executeRaw`INSERT INTO "delivery_route_stations" ("routeId", "stationId", "carrierId", "destinationLocationId") VALUES (${route}::uuid, ${station}::uuid, ${carrierA}::uuid, ${destination}::uuid)`;
    expect(await db.$queryRaw<any[]>`SELECT "stationId" FROM "delivery_route_stations" WHERE "routeId"=${route}::uuid`).toHaveLength(1);
  });
});
