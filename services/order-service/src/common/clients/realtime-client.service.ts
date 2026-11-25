import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

const TIMEOUT_MS = 3_000; // realtime is fire-and-forget; shorter timeout

@Injectable()
export class RealtimeClientService {
  private readonly baseUrl: string;
  private readonly internalApiKey: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl =
      this.configService.getOrThrow<string>(
        'services.realtime',
      );

    this.internalApiKey =
      this.configService.getOrThrow<string>(
        'REALTIME_INTERNAL_API_KEY',
      );
  }

  // Fire-and-forget — callers should .catch() these, realtime is non-critical
  async emitOrderCreated(
    branchId: string,
    order: any,
  ): Promise<void> {
    await firstValueFrom(
      this.httpService.post(
        `${this.baseUrl}/realtime/order-created`,
        { branchId, order },
        {
          timeout: TIMEOUT_MS,
          headers: {
            'x-internal-api-key':
              this.internalApiKey,
          },
        },
      ),
    );
  }

  async emitOrderStatusUpdate(
    branchId: string,
    status:
      | 'APPROVED'
      | 'COMPLETED'
      | 'REJECTED'
      | 'CANCELLED'
      | 'ON_HOLD',
    payload: any,
  ): Promise<void> {
    await firstValueFrom(
      this.httpService.post(
        `${this.baseUrl}/realtime/order-status`,
        { branchId, status, payload },
        {
          timeout: TIMEOUT_MS,
          headers: {
            'x-internal-api-key':
              this.internalApiKey,
          },
        },
      ),
    );
  }
}
