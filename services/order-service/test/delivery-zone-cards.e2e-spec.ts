import { randomUUID } from 'crypto';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../src/prisma/prisma.service';
import { DeliveryZoneCardsService } from '../src/modules/delivery/delivery-zone-cards.service';

describe('carrier zone rate cards (real Postgres)', () => {
  let db: PrismaService; let service: DeliveryZoneCardsService;
  const carrier = randomUUID(); const zone = 'HIGHWAY_NEAR';
  const tier = { minWeightGrams: 1, maxWeightGrams: 5000, includedWeightGrams: 5000, baseFeeCents: 15000, extraKgFeeCents: 2000, packagingFeeCents: 3000 };
  beforeAll(async () => {
    const url = process.env.ORDER_TEST_DATABASE_URL;
    if (!url || !/test/i.test(new URL(url).pathname)) throw new Error('A test database is required');
    db = new PrismaService({ get: (k: string) => k === 'DATABASE_URL' ? url : undefined } as ConfigService); await db.$connect(); service = new DeliveryZoneCardsService(db);
    await db.$executeRaw`INSERT INTO "delivery_carriers" ("id", "code", "name", "type", "trackingMode") VALUES (${carrier}::uuid, ${`TEST_${carrier.replace(/-/g, '').toUpperCase()}`}, 'Test zone carrier', 'STAGE_SHUTTLE', 'DRIVER_HANDOFF')`;
  });
  afterAll(async () => {
    await db.$executeRaw`DELETE FROM "delivery_carrier_zone_rate_audit" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_zone_rates" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carrier_zone_rate_cards" WHERE "carrierId"=${carrier}::uuid`;
    await db.$executeRaw`DELETE FROM "delivery_carriers" WHERE "id"=${carrier}::uuid`;
    await db.$disconnect();
  });
  it('rejects overlaps and serializes conflicting edits with an audit trail', async () => {
    await expect(service.replace(carrier, zone, { version: 0, actor: 'admin', rates: [tier, { ...tier, minWeightGrams: 5000 }] })).rejects.toThrow('Overlapping');
    const edits = await Promise.allSettled([service.replace(carrier, zone, { version: 0, actor: 'a', rates: [tier] }), service.replace(carrier, zone, { version: 0, actor: 'b', rates: [tier] })]);
    expect(edits.filter((x) => x.status === 'fulfilled')).toHaveLength(1);
    const listing = await service.list();
    expect(listing.cards).toEqual(expect.arrayContaining([expect.objectContaining({ carrierId: carrier, rateZone: zone, version: 1, rates: [tier] })]));
    expect(await db.$queryRaw<any[]>`SELECT "version" FROM "delivery_carrier_zone_rate_audit" WHERE "carrierId"=${carrier}::uuid`).toEqual([{ version: 1 }]);
  });
});
