import { envSchema } from './env.validation';

export default () => {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    process.stderr.write(
      JSON.stringify({
        level: 'fatal',
        msg: 'Environment validation failed — pricing-service cannot start',
        errors: parsed.error.flatten().fieldErrors,
        time: new Date().toISOString(),
      }) + '\n',
    );
    process.exit(1);
  }

  const env = parsed.data;

  return {
    port: env.PORT,
    logLevel: env.LOG_LEVEL,
    primaryBranchId: env.PRIMARY_BRANCH_ID,
    anthropicApiKey: env.ANTHROPIC_API_KEY,
  };
};
