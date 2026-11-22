import { HttpService } from '@nestjs/axios';
import {
  Injectable,
  ServiceUnavailableException,
  BadGatewayException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';
import { buildStkPushPayload, buildStkQueryPayload } from '../mpesa';

const TIMEOUT_MS = 15_000;
const TOKEN_REFRESH_MARGIN_MS = 60_000;

// Daraja API base URLs. MPESA_ENV defaults to sandbox — production requires
// an explicit, deliberate MPESA_ENV=production.
const BASE_URLS: Record<'sandbox' | 'production', string> = {
  sandbox: 'https://sandbox.safaricom.co.ke',
  production: 'https://api.safaricom.co.ke',
};

interface MpesaConfig {
  env: 'sandbox' | 'production';
  consumerKey?: string;
  consumerSecret?: string;
  shortcode?: string;
  passkey?: string;
  callbackUrl?: string;
}

interface TokenCache {
  accessToken: string;
  expiresAt: number;
}

/**
 * Thin Daraja client. Nothing here is allowed to "half work": when the
 * M-Pesa env vars are missing, every call fails with a 503 listing exactly
 * which variables are absent, and no request ever leaves the machine.
 */
@Injectable()
export class MpesaClientService {
  private tokenCache: TokenCache | null = null;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  isConfigured(): { configured: boolean; missing: string[] } {
    const config = this.config();
    const missing: string[] = [];
    if (!config.consumerKey) missing.push('MPESA_CONSUMER_KEY');
    if (!config.consumerSecret) missing.push('MPESA_CONSUMER_SECRET');
    if (!config.shortcode) missing.push('MPESA_SHORTCODE');
    if (!config.passkey) missing.push('MPESA_PASSKEY');
    if (!config.callbackUrl) missing.push('MPESA_CALLBACK_URL');
    return { configured: missing.length === 0, missing };
  }

  private config(): MpesaConfig {
    const get = <T = string>(key: string): T | undefined =>
      this.configService.get<T>(`mpesa.${key}`);
    return {
      env: get<'sandbox' | 'production'>('env') ?? 'sandbox',
      consumerKey: get('consumerKey'),
      consumerSecret: get('consumerSecret'),
      shortcode: get('shortcode'),
      passkey: get('passkey'),
      callbackUrl: get('callbackUrl'),
    };
  }

  private requireConfig(): MpesaConfig & {
    consumerKey: string;
    consumerSecret: string;
    shortcode: string;
    passkey: string;
    callbackUrl: string;
  } {
    const { configured, missing } = this.isConfigured();
    if (!configured) {
      throw new ServiceUnavailableException(
        `M-Pesa is not configured on this server — missing: ${missing.join(', ')}. ` +
          'Ask an admin to set the MPESA_* environment variables. No prompt is being sent.',
      );
    }
    const config = this.config();
    return config as MpesaConfig & {
      consumerKey: string;
      consumerSecret: string;
      shortcode: string;
      passkey: string;
      callbackUrl: string;
    };
  }

  private baseUrl(config: MpesaConfig): string {
    return BASE_URLS[config.env];
  }

  private async getAccessToken(config = this.requireConfig()): Promise<string> {
    if (this.tokenCache && this.tokenCache.expiresAt > Date.now() + TOKEN_REFRESH_MARGIN_MS) {
      return this.tokenCache.accessToken;
    }
    const auth = Buffer.from(`${config.consumerKey}:${config.consumerSecret}`).toString('base64');
    let response: any;
    try {
      response = await firstValueFrom(
        this.httpService.get(
          `${this.baseUrl(config)}/oauth/v1/generate?grant_type=client_credentials`,
          {
            timeout: TIMEOUT_MS,
            headers: { Authorization: `Basic ${auth}` },
          },
        ),
      );
    } catch (err) {
      this.raiseDarajaError(err, 'OAuth token request');
    }
    const token = response?.data?.access_token;
    const expiresIn = Number(response?.data?.expires_in ?? 3599);
    if (!token) {
      throw new BadGatewayException('M-Pesa (Daraja) returned no access token. Check the consumer key/secret.');
    }
    this.tokenCache = { accessToken: token, expiresAt: Date.now() + expiresIn * 1000 };
    return token;
  }

  async stkPush(input: {
    phone: string;
    amountKes: number;
    accountReference: string;
    transactionDesc: string;
  }): Promise<{
    merchantRequestId: string | null;
    checkoutRequestId: string;
    responseCode: string;
    customerMessage: string;
  }> {
    const config = this.requireConfig();
    const token = await this.getAccessToken(config);
    const payload = buildStkPushPayload({
      shortcode: config.shortcode,
      passkey: config.passkey,
      phone: input.phone,
      amountKes: input.amountKes,
      callbackUrl: config.callbackUrl,
      accountReference: input.accountReference,
      transactionDesc: input.transactionDesc,
    });

    let response: any;
    try {
      response = await firstValueFrom(
        this.httpService.post(`${this.baseUrl(config)}/mpesa/stkpush/v1/processrequest`, payload, {
          timeout: TIMEOUT_MS,
          headers: { Authorization: `Bearer ${token}` },
        }),
      );
    } catch (err) {
      this.raiseDarajaError(err, 'STK push');
    }

    const data = response?.data ?? {};
    const responseCode = String(data.ResponseCode ?? '');
    if (responseCode !== '0' || !data.CheckoutRequestID) {
      throw new BadGatewayException(
        `M-Pesa refused the prompt: ${data.errorMessage ?? data.CustomerMessage ?? data.ResponseDescription ?? `response code ${responseCode || 'unknown'}`}`,
      );
    }
    return {
      merchantRequestId: data.MerchantRequestID ? String(data.MerchantRequestID) : null,
      checkoutRequestId: String(data.CheckoutRequestID),
      responseCode,
      customerMessage: String(data.CustomerMessage ?? 'Check your phone and enter your M-Pesa PIN.'),
    };
  }

  /**
   * The verification query — called before recording a payment from a
   * callback. A forged callback cannot produce a verified result here because
   * this request is authenticated with the Daraja OAuth token.
   */
  async queryStkPush(checkoutRequestId: string): Promise<{
    responseCode: string;
    resultCode: string;
    resultDesc: string;
  }> {
    const config = this.requireConfig();
    const token = await this.getAccessToken(config);
    const payload = buildStkQueryPayload({
      shortcode: config.shortcode,
      passkey: config.passkey,
      checkoutRequestId,
    });

    let response: any;
    try {
      response = await firstValueFrom(
        this.httpService.post(`${this.baseUrl(config)}/mpesa/stkpushquery/v1/query`, payload, {
          timeout: TIMEOUT_MS,
          headers: { Authorization: `Bearer ${token}` },
        }),
      );
    } catch (err) {
      this.raiseDarajaError(err, 'STK push query');
    }

    const data = response?.data ?? {};
    return {
      responseCode: String(data.ResponseCode ?? ''),
      resultCode: String(data.ResultCode ?? ''),
      resultDesc: String(data.ResultDesc ?? ''),
    };
  }

  private raiseDarajaError(err: unknown, operation: string): never {
    if (err instanceof AxiosError && err.response) {
      const data = err.response.data as any;
      const detail = data?.errorMessage ?? data?.ResponseDescription ?? data?.errorCode ?? `HTTP ${err.response.status}`;
      throw new BadGatewayException(`M-Pesa ${operation} failed: ${detail}`);
    }
    throw new ServiceUnavailableException(`M-Pesa ${operation} failed — the payment service could not be reached. Try again.`);
  }
}
