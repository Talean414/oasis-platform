import { HttpService } from '@nestjs/axios';
import { HttpException, HttpStatus } from '@nestjs/common';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';

// Default timeout for all downstream HTTP calls.
// If a service hangs, the gateway won't hang forever with it.
const PROXY_TIMEOUT_MS = 8_000;

export class BaseProxyService {
  constructor(protected readonly httpService: HttpService) {}

  protected async get(url: string, headers?: Record<string, string>) {
    const response = await firstValueFrom(
      this.httpService
        .get(url, { headers, timeout: PROXY_TIMEOUT_MS })
        .pipe(catchError((error) => this.handleAxiosError(error))),
    );
    return response.data;
  }

  /**
   * Posts the exact bytes received, without re-serialising. Required to
   * relay requests whose signature is computed over the raw body (KCB Buni
   * IPN — see orders-proxy.kcbIpn).
   */
  protected async postRaw(
    url: string,
    raw: Buffer,
    headers?: Record<string, string>,
  ) {
    const response = await firstValueFrom(
      this.httpService
        .post(url, raw, {
          headers: { 'Content-Type': 'application/json', ...headers },
          timeout: PROXY_TIMEOUT_MS,
          // Never let axios re-encode the buffer.
          transformRequest: [(data) => data],
        })
        .pipe(catchError((error) => this.handleAxiosError(error))),
    );
    return response.data;
  }

  protected async postMultipart(url: string, body: any, headers: Record<string, string>) {
    const response = await firstValueFrom(
      this.httpService
        .post(url, body, { headers, timeout: 45_000, maxBodyLength: 11 * 1024 * 1024 })
        .pipe(catchError((error) => this.handleAxiosError(error))),
    );
    return response.data;
  }

  protected async post(
    url: string,
    body: any,
    headers?: Record<string, string>,
  ) {
    const response = await firstValueFrom(
      this.httpService
        .post(url, body, { headers, timeout: PROXY_TIMEOUT_MS })
        .pipe(catchError((error) => this.handleAxiosError(error))),
    );
    return response.data;
  }

  protected async patch(
    url: string,
    body: any,
    headers?: Record<string, string>,
  ) {
    const response = await firstValueFrom(
      this.httpService
        .patch(url, body, { headers, timeout: PROXY_TIMEOUT_MS })
        .pipe(catchError((error) => this.handleAxiosError(error))),
    );
    return response.data;
  }

  protected async put(
    url: string,
    body: any,
    headers?: Record<string, string>,
  ) {
    const response = await firstValueFrom(
      this.httpService
        .put(url, body, { headers, timeout: PROXY_TIMEOUT_MS })
        .pipe(catchError((error) => this.handleAxiosError(error))),
    );
    return response.data;
  }

  protected async delete(url: string, headers?: Record<string, string>) {
    const response = await firstValueFrom(
      this.httpService
        .delete(url, { headers, timeout: PROXY_TIMEOUT_MS })
        .pipe(catchError((error) => this.handleAxiosError(error))),
    );
    return response.data;
  }

  private handleAxiosError(error: any): never {
    if (error instanceof AxiosError && error.response) {
      const status = error.response.status;
      const data = error.response.data;

      // Pass through 4xx errors as-is — they are client mistakes (bad input,
      // not found, unauthorized) and the message is safe to forward.
      if (status >= 400 && status < 500) {
        throw new HttpException(
          data?.message ?? data ?? 'Request error',
          status,
        );
      }

      // 5xx from a downstream service — don't leak internal error details.
      // Log happens in the proxy layer; client gets a generic message.
      throw new HttpException(
        'A downstream service encountered an error. Please try again.',
        HttpStatus.BAD_GATEWAY,
      );
    }

    // No response at all — service is unreachable (timeout, network, container down)
    throw new HttpException(
      'Service temporarily unavailable. Please try again.',
      HttpStatus.SERVICE_UNAVAILABLE,
    );
  }
}
