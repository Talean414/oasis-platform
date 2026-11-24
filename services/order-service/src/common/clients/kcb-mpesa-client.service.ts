import { HttpService } from '@nestjs/axios';
import {
  BadGatewayException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';
import { randomUUID } from 'crypto';
import { buildKcbStkPushPayload } from '../mpesa';

const TIMEOUT_MS = 15_000;
const TOKEN_REFRESH_MARGIN_MS = 60_000;

interface KcbConfig {
  baseUrl: string;
  consumerKey?: string;
  consumerSecret?: string;
  sharedShortCode: boolean;
  paybillShortcode: string;
  accountNumber?: string;
  orgPassKey?: string;
  appBaseUrl?: string;
  callbackStrict: boolean;
  routeCode?: string;
  operation: string;
  stkCallbackToken?: string;
  ipnPublicKey?: string;
}

interface TokenCache {
  accessToken: string;
  expiresAt: number;
}

/**
 * Thin KCB Buni client (Step 4, D9). When the KCB_* env vars are missing,
 * every call fails with a 503 listing exactly which variables are absent and
 * no request ever leaves the machine.
 *
 * IMPORTANT: Buni exposes no documented status-query endpoint for STK push
 * in the integration pack we have. Payment confirmation therefore relies on
 * the async callback alone. See MpesaPaymentsService — until KCB provides a
 * query endpoint or signed callbacks, set KCB_CALLBACK_STRICT=true to refuse
 * recording from unverified callbacks (sales then stay PENDING until an
 * admin reconciles against the KCB statement).
 */
@Injectable()
export class KcbMpesaClientService {
  private tokenCache: TokenCache | null = null;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  isConfigured(): { configured: boolean; missing: string[] } {
    const config = this.config();
    const missing: string[] = [];
    if (!config.consumerKey) missing.push('KCB_CONSUMER_KEY');
    if (!config.consumerSecret) missing.push('KCB_CONSUMER_SECRET');
    if (!config.paybillShortcode) missing.push('KCB_PAYBILL_SHORTCODE');
    if (config.sharedShortCode && !config.accountNumber) missing.push('KCB_ACCOUNT_NUMBER');
    if (!config.appBaseUrl) missing.push('APP_BASE_URL');
    return { configured: missing.length === 0, missing };
  }

  /** Sandbox checkout is deliberately impossible against a production URL or tolerant callbacks. */
  assertCheckoutSandboxConfigured(): void {
    const cfg = this.config();
    const status = this.isConfigured();
    if (!status.configured || cfg.baseUrl !== 'https://uat.buni.kcbgroup.com' || !cfg.callbackStrict || !cfg.stkCallbackToken || cfg.stkCallbackToken.length < 32 || !cfg.routeCode) {
      throw new ServiceUnavailableException('Checkout sandbox requires UAT URL, strict callbacks, a long callback token, route code and KCB configuration');
    }
  }

  /** True when callbacks must never be recorded without independent verification. */
  isCallbackStrict(): boolean {
    return this.config().callbackStrict;
  }

  /** PEM KCB issues for the IPN route, or undefined when not configured. */
  getIpnPublicKey(): string | undefined {
    return this.config().ipnPublicKey;
  }

  /** Capability token for the unsigned STK callback route, or undefined. */
  getStkCallbackToken(): string | undefined {
    return this.config().stkCallbackToken;
  }

  callbackMode(): 'strict' | 'tolerant' {
    return this.isCallbackStrict() ? 'strict' : 'tolerant';
  }

  private config(): KcbConfig {
    const get = <T = string>(key: string): T | undefined =>
      this.configService.get<T>(`kcb.${key}`);
    return {
      baseUrl: (get('baseUrl') ?? 'https://uat.buni.kcbgroup.com').replace(/\/+$/, ''),
      consumerKey: get('consumerKey') || undefined,
      consumerSecret: get('consumerSecret') || undefined,
      sharedShortCode: get('sharedShortCode') !== 'false',
      paybillShortcode: get('paybillShortcode') ?? '522522',
      accountNumber: get('accountNumber') || undefined,
      orgPassKey: get('orgPassKey') || undefined,
      appBaseUrl: get('appBaseUrl') || undefined,
      callbackStrict: get('callbackStrict') === 'true',
      routeCode: get('routeCode') || undefined,
      operation: get('operation') || 'STKPush',
      stkCallbackToken: get('stkCallbackToken') || undefined,
      ipnPublicKey: get('ipnPublicKey') || undefined,
    };
  }

  private requireConfig(): KcbConfig & {
    consumerKey: string;
    consumerSecret: string;
    paybillShortcode: string;
    appBaseUrl: string;
  } {
    const { configured, missing } = this.isConfigured();
    if (!configured) {
      throw new ServiceUnavailableException(
        `KCB M-Pesa is not configured on this server — missing: ${missing.join(', ')}. ` +
          'Ask an admin to set the KCB_* environment variables. No prompt is being sent.',
      );
    }
    const config = this.config();
    return config as KcbConfig & {
      consumerKey: string;
      consumerSecret: string;
      paybillShortcode: string;
      appBaseUrl: string;
    };
  }

  private async getAccessToken(config = this.requireConfig()): Promise<string> {
    if (this.tokenCache && this.tokenCache.expiresAt > Date.now()) {
      return this.tokenCache.accessToken;
    }
    const credentials = Buffer.from(`${config.consumerKey}:${config.consumerSecret}`).toString('base64');
    let response: any;
    try {
      response = await firstValueFrom(
        this.httpService.post(
          `${config.baseUrl}/token?grant_type=client_credentials`,
          null,
          {
            timeout: TIMEOUT_MS,
            headers: {
              Authorization: `Basic ${credentials}`,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          },
        ),
      );
    } catch (err) {
      this.raiseKcbError(err, 'OAuth token request');
    }
    const token = response?.data?.access_token;
    const expiresIn = Number(response?.data?.expires_in ?? 3599);
    if (!token) {
      throw new BadGatewayException('KCB Buni returned no access token. Check the consumer key/secret.');
    }
    // Refresh 60s before expiry, as Buni recommends.
    this.tokenCache = { accessToken: token, expiresAt: Date.now() + (Math.max(expiresIn, 120) - 60) * 1000 };
    return token;
  }

  async sandboxCheckoutStkPush(input: { phoneNumber: string; amountKes: number; orderReference: string; description: string }) {
    this.assertCheckoutSandboxConfigured();
    return this.stkPush(input);
  }

  /**
   * Trigger M-Pesa STK push via KCB Buni.
   * Shared Paybill (522522): funds route by the KCB account number, so the
   * invoiceNumber is "<account>-<orderReference>" (e.g. 1234567-OAS-1A2B3C4D).
   */
  async stkPush(input: {
    phoneNumber: string;
    amountKes: number;
    orderReference: string;
    description: string;
  }): Promise<{
    checkoutRequestId: string;
    merchantRequestId: string | null;
    invoiceNumber: string;
    customerMessage: string;
  }> {
    const config = this.requireConfig();
    const payload = buildKcbStkPushPayload({
      phoneNumber: input.phoneNumber,
      amountKes: input.amountKes,
      accountReference: input.orderReference,
      description: input.description,
      accountNumber: config.accountNumber ?? '',
      sharedShortCode: config.sharedShortCode,
      paybillShortcode: config.paybillShortcode,
      orgPassKey: config.orgPassKey,
      appBaseUrl: config.appBaseUrl,
      callbackToken: config.stkCallbackToken,
    });
    const token = await this.getAccessToken(config);

    // Buni's M-PESA Express expects these headers (routeCode is assigned per
    // integration). Without a routeCode the request goes out as our plain
    // example shaped it — some integrations work without it, but if your Buni
    // pack assigns one, set KCB_ROUTE_CODE.
    const buniHeaders: Record<string, string> = {
      operation: config.operation,
      messageId: randomUUID().replace(/-/g, '').slice(0, 32),
    };
    if (config.routeCode) buniHeaders.routeCode = config.routeCode;

    let response: any;
    try {
      response = await firstValueFrom(
        this.httpService.post(`${config.baseUrl}/mm/api/request/1.0.0/stkpush`, payload, {
          timeout: TIMEOUT_MS,
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            ...buniHeaders,
          },
        }),
      );
    } catch (err) {
      this.raiseKcbError(err, 'STK push');
    }

    // Buni answers with two independent verdicts — the gateway's
    // header.statusCode and Safaricom's response.ResponseCode. BOTH must be
    // zero. A non-zero in either is a business failure even on HTTP 200.
    const data = response?.data ?? {};
    const headerCode = data?.header?.statusCode;
    const safaricomCode = data?.response?.ResponseCode ?? data?.ResponseCode;
    const isZero = (v: unknown) =>
      v !== undefined && v !== null && String(v).trim() !== '' && Number(v) === 0;
    const hasVerdict = headerCode !== undefined || safaricomCode !== undefined;
    if (
      hasVerdict &&
      !(
        (headerCode === undefined || isZero(headerCode)) &&
        (safaricomCode === undefined || isZero(safaricomCode))
      )
    ) {
      const msg =
        data?.header?.statusMessage ??
        data?.header?.statusDescription ??
        data?.response?.ResponseDescription ??
        data?.response?.CustomerMessage ??
        'the payment gateway reported a failure';
      throw new BadGatewayException(`KCB M-Pesa STK push failed: ${msg}`);
    }

    // Buni wraps the M-Pesa fields in `response` in some API revisions —
    // accept both shapes rather than guess once and be wrong forever.
    const r = data?.response ?? data;
    const checkoutRequestId =
      r?.CheckoutRequestID ?? r?.CheckoutRequestId ?? data?.CheckoutRequestID ?? r?.checkoutRequestID ?? null;
    const merchantRequestId = r?.MerchantRequestID ?? data?.MerchantRequestID ?? r?.merchantRequestID ?? null;

    if (!checkoutRequestId) {
      // The prompt may or may not have gone out. Fail loudly — the cashier
      // must NOT take another payment for this sale — and log the full body
      // so support can trace by invoiceNumber.
      throw new BadGatewayException(
        `KCB Buni did not return a checkout request id (invoice ${payload.invoiceNumber}). ` +
          'Do NOT take another payment for this sale — ask an admin to check the order logs.',
      );
    }

    return {
      checkoutRequestId: String(checkoutRequestId),
      merchantRequestId: merchantRequestId ? String(merchantRequestId) : null,
      invoiceNumber: payload.invoiceNumber,
      customerMessage: String(
        r?.CustomerMessage ?? r?.ResponseDescription ?? r?.customerMessage ?? data?.message ??
          'Prompt sent. Ask the customer to enter their M-Pesa PIN.',
      ),
    };
  }

  private raiseKcbError(err: unknown, operation: string): never {
    if (err instanceof AxiosError && err.response) {
      const data = err.response.data as any;
      const detail =
        data?.response?.errorMessage ??
        data?.errorMessage ??
        data?.message ??
        data?.responseDescription ??
        `HTTP ${err.response.status}`;
      throw new BadGatewayException(`KCB M-Pesa ${operation} failed: ${detail}`);
    }
    throw new ServiceUnavailableException(
      `KCB M-Pesa ${operation} failed — the payment service could not be reached. Try again.`,
    );
  }
}
