import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3004),

  DATABASE_URL: z.string().min(1),

  // Downstream services this service calls directly
  INVENTORY_SERVICE_URL: z.string().url(),
  REALTIME_SERVICE_URL: z.string().url(),

  REALTIME_INTERNAL_API_KEY: z.string().min(16),

  // KCB Buni (Step 4, D9). ALL optional — the service starts fine without
  // them; the STK route refuses with a clear error until they are set.
  // KCB M-Pesa: shared Paybill 522522 + the Oasis KCB account as the routing
  // reference. Sandbox default is the UAT base URL.
  KCB_BASE_URL: z.string().url().default('https://uat.buni.kcbgroup.com'),
  KCB_CONSUMER_KEY: z.string().optional(),
  KCB_CONSUMER_SECRET: z.string().optional(),
  KCB_SHARED_SHORTCODE: z.enum(['true', 'false']).default('true'),
  KCB_PAYBILL_SHORTCODE: z.string().default('522522'),
  KCB_ACCOUNT_NUMBER: z.string().optional(),
  KCB_ORG_PASSKEY: z.string().optional(),
  APP_BASE_URL: z.string().optional(),
  // 'true': never record from an unverified callback (sale stays PENDING
  // until an admin reconciles). Default tolerant — see BLUEPRINT D9.
  KCB_CALLBACK_STRICT: z.enum(['true', 'false']).default('false'),

  // Observability
  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
});

export type EnvConfig = z.infer<typeof envSchema>;
