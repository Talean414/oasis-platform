import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3007),

  DATABASE_URL: z.string().min(1),

  // Removed: JWT keys, Redis — this service doesn't sign/verify tokens or use Redis.
  // They were copied from auth-service and served no purpose here.

  // When you wire up real providers, add their credentials here:
  // SMS_API_KEY: z.string().min(1),
  // EMAIL_API_KEY: z.string().min(1),

  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
});

export type EnvConfig = z.infer<typeof envSchema>;
