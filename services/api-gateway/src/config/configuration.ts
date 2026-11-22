import { envSchema } from './env.validation';

export default () => {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    process.stderr.write(
      JSON.stringify({
        level: 'fatal',
        msg: 'Environment validation failed — api-gateway cannot start',
        errors: parsed.error.flatten().fieldErrors,
        time: new Date().toISOString(),
      }) + '\n',
    );
    process.exit(1);
  }

  const env = parsed.data;

  // Normalize keys — env vars store \n as literal string, RS256 needs real newlines
  const formatKey = (key: string) => key.replace(/\\n/g, '\n');

  return {
    port: env.PORT,
    corsOrigin: env.CORS_ORIGIN,
    logLevel: env.LOG_LEVEL,
    jwt: {
      accessPublicKey: formatKey(env.JWT_ACCESS_PUBLIC_KEY),
    },
    internalApiKeys: {
      employees: env.EMPLOYEE_INTERNAL_API_KEY,
      auth: env.AUTH_INTERNAL_API_KEY || env.EMPLOYEE_INTERNAL_API_KEY,
    },
    services: {
      auth: env.AUTH_SERVICE_URL,
      employees: env.EMPLOYEE_SERVICE_URL,
      inventory: env.INVENTORY_SERVICE_URL,
      orders: env.ORDER_SERVICE_URL,
      realtime: env.REALTIME_SERVICE_URL,
      notifications: env.NOTIFICATION_SERVICE_URL,
    },
  };
};
