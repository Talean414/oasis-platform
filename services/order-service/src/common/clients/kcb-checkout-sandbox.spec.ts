import { KcbMpesaClientService } from './kcb-mpesa-client.service';

describe('checkout sandbox configuration gate', () => {
  const base: Record<string, string> = { baseUrl: 'https://uat.buni.kcbgroup.com', consumerKey: 'test', consumerSecret: 'test', sharedShortCode: 'true', paybillShortcode: '522522', accountNumber: '8089796', appBaseUrl: 'https://example.test', callbackStrict: 'true', stkCallbackToken: 'a'.repeat(32), routeCode: 'test' };
  const client = (patch: Record<string, string | undefined>) => new KcbMpesaClientService({} as any, { get: (key: string) => ({ ...base, ...patch })[key.replace(/^kcb\./, '')] } as any);
  it('accepts only explicitly configured UAT with strict callback handling', () => {
    expect(() => client({}).assertCheckoutSandboxConfigured()).not.toThrow();
    for (const bad of [{ baseUrl: 'https://production.example' }, { baseUrl: 'https://uat.buni.kcbgroup.com.attacker.test' }, { callbackStrict: 'false' }, { stkCallbackToken: '' }, { routeCode: '' }, { accountNumber: '' }]) expect(() => client(bad).assertCheckoutSandboxConfigured()).toThrow();
  });
});
