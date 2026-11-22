// Smoke test: the app module boots against the test database.
// Requires EMPLOYEE_TEST_DATABASE_URL pointing at a database whose name
// contains "test".

process.env.NODE_ENV = 'test';
process.env.INTERNAL_API_KEY = process.env.INTERNAL_API_KEY ?? 'test-internal-key-0123456789';

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('App (e2e)', () => {
  let app: INestApplication;

  beforeAll(() => {
    const url = process.env.EMPLOYEE_TEST_DATABASE_URL;
    if (!url) throw new Error('EMPLOYEE_TEST_DATABASE_URL is required');
    if (!/test/i.test(new URL(url).pathname)) {
      throw new Error('Refusing to run: database name must contain "test"');
    }
    process.env.DATABASE_URL = url;
  });

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    // Mirror main.ts — the spec builds the app without the bootstrap.
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterEach(async () => {
    await app?.close();
  });

  it('rejects unauthenticated internal calls', () => {
    return request(app.getHttpServer()).get('/api/employees').expect(401);
  });

  it('health endpoint reports database connectivity', async () => {
    const res = await request(app.getHttpServer()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.database).toBe('connected');
  });
});
