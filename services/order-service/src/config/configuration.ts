import { envSchema } from './env.validation';

export default () => {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    process.stderr.write(
      JSON.stringify({
        level: 'fatal',
        msg: 'Environment validation failed — order-service cannot start',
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
    services: {
      inventory: env.INVENTORY_SERVICE_URL,
      realtime: env.REALTIME_SERVICE_URL,
    },
    kcb: {
      baseUrl: env.KCB_BASE_URL,
      consumerKey: env.KCB_CONSUMER_KEY,
      consumerSecret: env.KCB_CONSUMER_SECRET,
      sharedShortCode: env.KCB_SHARED_SHORTCODE,
      paybillShortcode: env.KCB_PAYBILL_SHORTCODE,
      accountNumber: env.KCB_ACCOUNT_NUMBER,
      orgPassKey: env.KCB_ORG_PASSKEY,
      appBaseUrl: env.APP_BASE_URL,
      callbackStrict: env.KCB_CALLBACK_STRICT,
      routeCode: env.KCB_ROUTE_CODE,
      operation: env.KCB_OPERATION,
      stkCallbackToken: env.KCB_STK_CALLBACK_TOKEN,
      ipnPublicKey: env.KCB_IPN_PUBLIC_KEY,
    },
  };
};
