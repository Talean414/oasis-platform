import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3002), // was 3000 — wrong default

  DATABASE_URL: z.string().min(1),

  // Removed: JWT keys, Redis — employee service never signs tokens or uses Redis.
  // Those were copied from auth-service and required deployment to supply
  // 7 env vars that were completely unused.

  // Shared secret for internal service-to-service calls (gateway, auth-service).
  // This service has no request-level auth otherwise — Docker network
  // isolation alone isn't defense against a compromised sibling container.
  INTERNAL_API_KEY: z.string().min(16),

  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
});

export type EnvConfig = z.infer<typeof envSchema>;
