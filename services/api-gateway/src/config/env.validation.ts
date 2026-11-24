import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3000),

  // JWT — gateway only needs the public key to verify tokens
  JWT_ACCESS_PUBLIC_KEY: z.string().min(1),

  // Downstream service URLs — all required, validated at startup
  // If any are missing the gateway crashes immediately with a clear message
  AUTH_SERVICE_URL: z.string().url(),
  EMPLOYEE_SERVICE_URL: z.string().url(),
  EMPLOYEE_INTERNAL_API_KEY: z.string().min(16),
  // Optional dedicated key for gateway → auth-service internal calls.
  // Falls back to EMPLOYEE_INTERNAL_API_KEY when unset.
  AUTH_INTERNAL_API_KEY: z.union([z.literal(''), z.string().min(16)]).optional(),
  INVENTORY_SERVICE_URL: z.string().url(),
  ORDER_SERVICE_URL: z.string().url(),
  REALTIME_SERVICE_URL: z.string().url(),
  NOTIFICATION_SERVICE_URL: z.string().url(),

  // Security
  CORS_ORIGIN: z.string().min(1),

  // Observability
  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
});

export type EnvConfig = z.infer<typeof envSchema>;
