import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3005),

  DATABASE_URL: z.string().min(1),

  // AI integration — validated at startup so you know immediately if missing
  ANTHROPIC_API_KEY: z.string().min(1),

  // Business config
  PRIMARY_BRANCH_ID: z.string().min(1).default('kisii'),

  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
});

export type EnvConfig = z.infer<typeof envSchema>;
