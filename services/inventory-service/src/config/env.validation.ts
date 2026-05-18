import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3003),

  DATABASE_URL: z.string().min(1),

  REALTIME_SERVICE_URL: z.string().url(),

  REALTIME_INTERNAL_API_KEY: z.string().min(16),

  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
});

export type EnvConfig = z.infer<typeof envSchema>;
