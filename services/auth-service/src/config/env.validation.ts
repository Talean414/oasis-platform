import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3001),

  DATABASE_URL: z.string().min(1),
  REDIS_URL: z.string().min(1),

  // JWT Keys - loaded from env vars (not filesystem)
  JWT_ACCESS_PRIVATE_KEY: z.string().min(1),
  JWT_ACCESS_PUBLIC_KEY: z.string().min(1),
  JWT_REFRESH_PRIVATE_KEY: z.string().min(1),
  JWT_REFRESH_PUBLIC_KEY: z.string().min(1),

  ACCESS_TOKEN_TTL: z.string().min(1),
  REFRESH_TOKEN_TTL: z.string().min(1),

  // Service communication
  EMPLOYEE_SERVICE_URL: z.string().url(),
  EMPLOYEE_INTERNAL_API_KEY: z.string().min(16),
  // Optional dedicated key for gateway → auth-service internal calls.
  // Falls back to EMPLOYEE_INTERNAL_API_KEY when unset.
  AUTH_INTERNAL_API_KEY: z.union([z.literal(''), z.string().min(16)]).optional(),

  // Observability
  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),

  // Security
  CORS_ORIGIN: z.string().min(1),
});

export type EnvConfig = z.infer<typeof envSchema>;
