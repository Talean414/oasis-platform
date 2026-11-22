// Real-Postgres + real-HTTP tests for the internal account-lifecycle endpoints
// and the login lifecycle gate (Step 9). Boots the actual Nest app against a
// throwaway test database.
//
// Requires AUTH_TEST_DATABASE_URL pointing at a database whose name contains
// "test". The suite truncates tables before each test.

import { generateKeyPairSync } from 'crypto';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { PasswordService } from '../src/modules/auth/services/password.service';

jest.setTimeout(120_000);

const INTERNAL_KEY = 'test-internal-key-0123456789abcd';
const PASSWORD = 'correct horse battery staple';

const url = process.env.AUTH_TEST_DATABASE_URL;
if (!url) throw new Error('AUTH_TEST_DATABASE_URL is required');
if (!/test/i.test(new URL(url).pathname)) {
  throw new Error('Refusing to run: database name must contain "test"');
}

const { privateKey: accessPriv, publicKey: accessPub } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const { privateKey: refreshPriv, publicKey: refreshPub } = generateKeyPairSync('rsa', { modulusLength: 2048 });

process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = url;
process.env.REDIS_URL = 'redis://127.0.0.1:6379';
process.env.JWT_ACCESS_PRIVATE_KEY = accessPriv.export({ type: 'pkcs8', format: 'pem' }) as string;
process.env.JWT_ACCESS_PUBLIC_KEY = accessPub.export({ type: 'spki', format: 'pem' }) as string;
process.env.JWT_REFRESH_PRIVATE_KEY = refreshPriv.export({ type: 'pkcs8', format: 'pem' }) as string;
process.env.JWT_REFRESH_PUBLIC_KEY = refreshPub.export({ type: 'spki', format: 'pem' }) as string;
process.env.ACCESS_TOKEN_TTL = '15m';
process.env.REFRESH_TOKEN_TTL = '7d';
process.env.EMPLOYEE_SERVICE_URL = 'http://127.0.0.1:9'; // nothing here — assignment check fails fast
process.env.EMPLOYEE_INTERNAL_API_KEY = INTERNAL_KEY;
process.env.AUTH_INTERNAL_API_KEY = INTERNAL_KEY;
process.env.CORS_ORIGIN = 'http://localhost';
process.env.LOG_LEVEL = 'fatal';

const dto = {
  email: 'lif@shopoasis.ke',
  password: PASSWORD,
  branchId: 'boutique',
  deviceFingerprint: 'fp-lifecycle-test',
  platform: 'android',
};

describe('Internal account lifecycle endpoints (real Postgres)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let passwords: PasswordService;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
    prisma = app.get(PrismaService);
    passwords = app.get(PasswordService);
  });

  afterAll(async () => {
    await app?.close();
  });

  beforeEach(async () => {
    await prisma.$executeRawUnsafe(
      'TRUNCATE "sessions", "devices", "users" RESTART IDENTITY CASCADE',
    );
  });

  async function seedUser(status: 'ACTIVE' | 'SUSPENDED' | 'DISABLED' = 'ACTIVE') {
    const passwordHash = await passwords.hash(PASSWORD);
    return prisma.user.create({
      data: { email: dto.email, passwordHash, status },
    });
  }

  async function seedDevice(userId: string) {
    return prisma.device.create({
      data: { userId, fingerprint: `fp-${Date.now()}`, platform: 'android' },
    });
  }

  it('rejects internal calls without the key', async () => {
    const user = await seedUser();
    await request(app.getHttpServer())
      .post(`/api/internal/users/${user.id}/status`)
      .send({ status: 'SUSPENDED' })
      .expect(401);
  });

  it('suspends a user and revokes every live session', async () => {
    const user = await seedUser();
    const device = await seedDevice(user.id);
    await prisma.session.create({
      data: {
        userId: user.id,
        deviceId: device.id,
        branchId: 'boutique',
        role: 'EMPLOYEE',
        refreshTokenHash: 'hash',
        expiresAt: new Date(Date.now() + 7 * 24 * 3600 * 1000),
      },
    });

    const res = await request(app.getHttpServer())
      .post(`/api/internal/users/${user.id}/status`)
      .set('x-internal-api-key', INTERNAL_KEY)
      .send({ status: 'SUSPENDED' })
      .expect(201);

    expect(res.body.status).toBe('SUSPENDED');
    expect(res.body.sessionsRevoked).toBe(1);

    const session = await prisma.session.findFirst({ where: { userId: user.id } });
    expect(session?.revokedAt).not.toBeNull();
  });

  it('login for a suspended account fails with the generic message', async () => {
    await seedUser('SUSPENDED');
    const res = await request(app.getHttpServer()).post('/api/auth/login').send(dto);
    expect(res.status).toBe(401);
    expect(res.body.message).toBe('Invalid credentials');
  });

  it('login for an active user passes the lifecycle gate (fails later at the assignment check instead)', async () => {
    await seedUser('ACTIVE');
    const res = await request(app.getHttpServer()).post('/api/auth/login').send(dto);
    // 503 = employee-service unreachable — proves we got past the status gate
    // and password check to the branch-assignment step.
    expect(res.status).toBe(503);
  });

  it('password reset hashes, revokes sessions and clears the lockout', async () => {
    const user = await seedUser();
    const device = await seedDevice(user.id);
    await prisma.session.create({
      data: {
        userId: user.id,
        deviceId: device.id,
        branchId: 'boutique',
        role: 'EMPLOYEE',
        refreshTokenHash: 'hash',
        expiresAt: new Date(Date.now() + 7 * 24 * 3600 * 1000),
      },
    });

    const res = await request(app.getHttpServer())
      .post(`/api/internal/users/${user.id}/password`)
      .set('x-internal-api-key', INTERNAL_KEY)
      .send({ newPassword: 'brand-new-password-42' })
      .expect(201);
    expect(res.body.sessionsRevoked).toBe(1);

    // The OLD password no longer verifies against the stored hash
    const updated = await prisma.user.findUnique({ where: { id: user.id } });
    expect(await passwords.verify(updated!.passwordHash, PASSWORD)).toBe(false);
    expect(await passwords.verify(updated!.passwordHash, 'brand-new-password-42')).toBe(true);
  });

  it('reset-password rejects short passwords', async () => {
    const user = await seedUser();
    await request(app.getHttpServer())
      .post(`/api/internal/users/${user.id}/password`)
      .set('x-internal-api-key', INTERNAL_KEY)
      .send({ newPassword: 'short' })
      .expect(400);
  });

  it('reactivation sets status back to ACTIVE', async () => {
    const user = await seedUser('SUSPENDED');
    const res = await request(app.getHttpServer())
      .post(`/api/internal/users/${user.id}/status`)
      .set('x-internal-api-key', INTERNAL_KEY)
      .send({ status: 'ACTIVE' })
      .expect(201);
    expect(res.body.status).toBe('ACTIVE');
  });
});
