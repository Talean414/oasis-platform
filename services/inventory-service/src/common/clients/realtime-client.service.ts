import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

const TIMEOUT_MS = 3_000;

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

  // Fire-and-forget — callers must .catch() this themselves using their Pino logger
  async emitInventoryUpdated(
    payload: any,
  ): Promise<void> {
    await firstValueFrom(
      this.httpService.post(
        `${this.baseUrl}/realtime/inventory-updated`,
        payload,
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
