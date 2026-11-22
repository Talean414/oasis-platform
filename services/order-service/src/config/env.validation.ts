import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3004),

  DATABASE_URL: z.string().min(1),

  // Downstream services this service calls directly
  INVENTORY_SERVICE_URL: z.string().url(),
  REALTIME_SERVICE_URL: z.string().url(),

  REALTIME_INTERNAL_API_KEY: z.string().min(16),

  // M-Pesa Daraja (Step 4, D9). ALL optional — the service starts fine
  // without them; the STK route refuses with a clear error until they are
  // set. MpesaClientService reads these directly, never trusts defaults.
  MPESA_ENV: z.enum(['sandbox', 'production']).default('sandbox'),
  MPESA_CONSUMER_KEY: z.string().optional(),
  MPESA_CONSUMER_SECRET: z.string().optional(),
  MPESA_SHORTCODE: z.string().optional(),
  MPESA_PASSKEY: z.string().optional(),
  MPESA_CALLBACK_URL: z.string().optional(),

  // Observability
  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
});

export type EnvConfig = z.infer<typeof envSchema>;
