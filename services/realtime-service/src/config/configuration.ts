import { envSchema } from './env.validation';

export default () => {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    process.stderr.write(
      JSON.stringify({
        level: 'fatal',
        msg: 'Environment validation failed — realtime-service cannot start',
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
    logLevel: env.LOG_LEVEL,
    internalApiKey: env.INTERNAL_API_KEY,
    jwtAccessPublicKey: formatKey(env.JWT_ACCESS_PUBLIC_KEY),
    // Parse comma-separated origins into array
    corsOrigins: env.CORS_ORIGIN.split(',').map((o) => o.trim()),
  };
};
