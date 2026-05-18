import { envSchema } from './env.validation';

export default () => {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    // Use stderr directly — logger isn't initialized yet at this point.
    // process.exit(1) instead of throw so the process manager sees a clean crash
    // and can restart with proper alerting.
    process.stderr.write(
      JSON.stringify({
        level: 'fatal',
        msg: 'Environment validation failed — auth-service cannot start',
        errors: parsed.error.flatten().fieldErrors,
        time: new Date().toISOString(),
      }) + '\n',
    );
    process.exit(1);
  }

  return parsed.data;
};
