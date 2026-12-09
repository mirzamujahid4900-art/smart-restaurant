import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { HealthModule } from '../src/health/health.module';
import { configureApp } from '../src/setup';
import { validateEnv } from '../src/config/env';

describe('Health endpoint', () => {
  let app: INestApplication;
  beforeAll(async () => {
    const mod = await Test.createTestingModule({ imports: [HealthModule] }).compile();
    app = mod.createNestApplication();
    configureApp(app, ['http://localhost:3000']);
    await app.init();
  });
  afterAll(async () => { await app.close(); });

  it('GET /api/v1/health returns ok', async () => {
    const res = await request(app.getHttpServer()).get('/api/v1/health').expect(200);
    expect(res.body.status).toBe('ok');
  });

  it('sends security headers', async () => {
    const res = await request(app.getHttpServer()).get('/api/v1/health');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });
});

describe('Environment validation', () => {
  const good = {
    DATABASE_URL: 'postgresql://x', JWT_ACCESS_SECRET: 'a'.repeat(32), JWT_REFRESH_SECRET: 'b'.repeat(32),
  };
  it('accepts a valid config', () => { expect(validateEnv(good).API_PORT).toBe(4000); });
  it('rejects short secrets', () => {
    expect(() => validateEnv({ ...good, JWT_ACCESS_SECRET: 'short' })).toThrow(/JWT_ACCESS_SECRET/);
  });
  it('rejects missing database url', () => {
    expect(() => validateEnv({ ...good, DATABASE_URL: undefined })).toThrow(/DATABASE_URL/);
  });
});
