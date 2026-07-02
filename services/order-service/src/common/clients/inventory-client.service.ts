import { HttpService } from '@nestjs/axios';
import {
  Injectable,
  InternalServerErrorException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';

const TIMEOUT_MS = 8_000;

@Injectable()
export class InventoryClientService {
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.baseUrl = this.configService.getOrThrow<string>('services.inventory');
  }

  async reserveInventory(payload: any): Promise<{ id: string }> {
    const response = await firstValueFrom(
      this.httpService
        .post(`${this.baseUrl}/reservations`, payload, { timeout: TIMEOUT_MS })
        .pipe(catchError((err) => this.handleError(err, 'reserveInventory'))),
    );
    return response.data;
  }

  async getVariant(
    variantId: string,
  ): Promise<{ id: string; wholesalePrice: string; retailPrice: string }> {
    const response = await firstValueFrom(
      this.httpService
        .get(`${this.baseUrl}/products/variants/${variantId}`, {
          timeout: TIMEOUT_MS,
        })
        .pipe(catchError((err) => this.handleError(err, 'getVariant'))),
    );
    return response.data;
  }

  async completeReservation(reservationId: string): Promise<void> {
    await firstValueFrom(
      this.httpService
        .patch(
          `${this.baseUrl}/reservations/${reservationId}/complete`,
          {},
          { timeout: TIMEOUT_MS },
        )
        .pipe(
          catchError((err) => this.handleError(err, 'completeReservation')),
        ),
    );
  }

  async releaseReservation(reservationId: string): Promise<void> {
    await firstValueFrom(
      this.httpService
        .patch(
          `${this.baseUrl}/reservations/${reservationId}/release`,
          {},
          { timeout: TIMEOUT_MS },
        )
        .pipe(
          catchError((err) => this.handleError(err, 'releaseReservation')),
        ),
    );
  }

  async validatePairing(
    productId: string,
    branchId: string,
    basket: { variantId: string; quantity: number }[],
  ): Promise<{ valid: boolean; errors: string[]; warnings: string[] }> {
    const response = await firstValueFrom(
      this.httpService
        .post(
          `${this.baseUrl}/pairing/validate/${productId}`,
          { branchId, basket },
          { timeout: TIMEOUT_MS },
        )
        .pipe(catchError((err) => this.handleError(err, 'validatePairing'))),
    );
    return response.data;
  }

  private handleError(error: any, operation: string): never {
    if (error instanceof AxiosError && error.response) {
      const status = error.response.status;
      const message = error.response.data?.message ?? 'Inventory service error';
      throw new InternalServerErrorException(
        `Inventory ${operation} failed (${status}): ${message}`,
      );
    }
    throw new ServiceUnavailableException(
      `Inventory service is unreachable during ${operation}`,
    );
  }
}
