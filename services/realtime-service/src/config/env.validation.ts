import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']),
  PORT: z.coerce.number().default(3006),

  // Shared secret for internal service-to-service HTTP calls.
  // Other services include this header when posting to /realtime/*
  INTERNAL_API_KEY: z.string().min(16),

  // Same RS256 public key api-gateway uses to verify access tokens — used
  // here to authenticate WebSocket connections at handshake time.
  JWT_ACCESS_PUBLIC_KEY: z.string().min(1),

  // Allowed WebSocket origins (comma-separated)
  // e.g. "http://localhost:3000,https://yourdomain.com"
  CORS_ORIGIN: z.string().min(1),

  LOG_LEVEL: z
    .enum(['trace', 'debug', 'info', 'warn', 'error', 'fatal'])
    .default('info'),
});

export type EnvConfig = z.infer<typeof envSchema>;
