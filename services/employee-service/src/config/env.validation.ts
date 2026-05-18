import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3002), // was 3000 — wrong default

  DATABASE_URL: z.string().min(1),

  // Removed: JWT keys, Redis — employee service never signs tokens or uses Redis.
  // Those were copied from auth-service and required deployment to supply
  // 7 env vars that were completely unused.

  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
});

export type EnvConfig = z.infer<typeof envSchema>;
