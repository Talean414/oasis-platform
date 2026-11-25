// Smoke test: the app module boots against the test database and the health
// endpoint reports connectivity. Requires AUTH_TEST_DATABASE_URL pointing at
// a database whose name contains "test".

import { generateKeyPairSync } from 'crypto';

process.env.NODE_ENV = 'test';
process.env.REDIS_URL = 'redis://127.0.0.1:6379';
process.env.CORS_ORIGIN = 'http://localhost';
process.env.EMPLOYEE_SERVICE_URL = 'http://127.0.0.1:9';
process.env.EMPLOYEE_INTERNAL_API_KEY = 'test-internal-key-0123456789abcd';
process.env.ACCESS_TOKEN_TTL = '15m';
process.env.REFRESH_TOKEN_TTL = '7d';

const url = process.env.AUTH_TEST_DATABASE_URL;
if (!url) throw new Error('AUTH_TEST_DATABASE_URL is required');
if (!/test/i.test(new URL(url).pathname)) {
  throw new Error('Refusing to run: database name must contain "test"');
}
process.env.DATABASE_URL = url;

const { privateKey: accessPriv, publicKey: accessPub } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const { privateKey: refreshPriv, publicKey: refreshPub } = generateKeyPairSync('rsa', { modulusLength: 2048 });
process.env.JWT_ACCESS_PRIVATE_KEY = accessPriv.export({ type: 'pkcs8', format: 'pem' }) as string;
process.env.JWT_ACCESS_PUBLIC_KEY = accessPub.export({ type: 'spki', format: 'pem' }) as string;
process.env.JWT_REFRESH_PRIVATE_KEY = refreshPriv.export({ type: 'pkcs8', format: 'pem' }) as string;
process.env.JWT_REFRESH_PUBLIC_KEY = refreshPub.export({ type: 'spki', format: 'pem' }) as string;

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('App (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(async () => {
    await app?.close();
  });

  it('health endpoint reports database connectivity', async () => {
    const res = await request(app.getHttpServer()).get('/api/health');
    expect(res.status).toBe(200);
  });

  it('rejects internal lifecycle calls without the key', async () => {
    await request(app.getHttpServer())
      .post('/api/internal/users/00000000-0000-0000-0000-000000000000/status')
      .send({ status: 'DISABLED' })
      .expect(401);
  });
});
