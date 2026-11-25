import { HttpService } from '@nestjs/axios';
import {
  HttpException,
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

  async storefrontPrices(variantIds: string[]): Promise<{ variantId: string; productId: string; name: string; sku: string; size: string; retailPrice: string; wholesalePrice: string }[]> {
    const response = await firstValueFrom(this.httpService.post(`${this.baseUrl}/internal/storefront-pricing/batch`, { variantIds }, { timeout: TIMEOUT_MS }).pipe(catchError((err) => this.handleError(err, 'storefrontPrices'))));
    return response.data;
  }
  async storefrontPacking(variantIds: string[]): Promise<{ variantId: string; weightGrams: number | null; bulky: boolean | null; lengthCm: number | null; widthCm: number | null; heightCm: number | null }[]> {
    const response = await firstValueFrom(this.httpService.post(`${this.baseUrl}/delivery-packing/batch`, { variantIds }, { timeout: TIMEOUT_MS }).pipe(catchError((err) => this.handleError(err, 'storefrontPacking'))));
    return response.data;
  }

  async reserveStorefrontBatch(payload: { batchId: string; items: { variantId: string; quantity: number }[] }): Promise<{ batchId: string; expiresAt: string; reservations: { variantId: string; reservationId: string }[] }> {
    const response = await firstValueFrom(this.httpService.post(`${this.baseUrl}/internal/storefront-holds`, payload, { timeout: TIMEOUT_MS }).pipe(catchError((err) => this.handleError(err, 'reserveStorefrontBatch'))));
    return response.data;
  }
  async verifyStorefrontBatch(batchId: string, items: { variantId: string; quantity: number }[]): Promise<{ batchId: string; expiresAt: string; reservations: { variantId: string; reservationId: string }[] }> {
    const response = await firstValueFrom(this.httpService.post(`${this.baseUrl}/internal/storefront-holds/${encodeURIComponent(batchId)}/verify`, { items }, { timeout: TIMEOUT_MS }).pipe(catchError((err) => this.handleError(err, 'verifyStorefrontBatch'))));
    return response.data;
  }
  async completeStorefrontBatch(batchId: string, items: { variantId: string; quantity: number }[]): Promise<{ batchId: string; status: string; alreadyCompleted: boolean }> {
    const response = await firstValueFrom(this.httpService.post(`${this.baseUrl}/internal/storefront-holds/${encodeURIComponent(batchId)}/complete`, { items }, { timeout: TIMEOUT_MS }).pipe(catchError((err) => this.handleError(err, 'completeStorefrontBatch'))));
    return response.data;
  }
  async cancelStorefrontBatch(batchId: string): Promise<{ batchId: string; released: number }> {
    const response = await firstValueFrom(this.httpService.post(`${this.baseUrl}/internal/storefront-holds/${encodeURIComponent(batchId)}/cancel`, {}, { timeout: TIMEOUT_MS }).pipe(catchError((err) => this.handleError(err, 'cancelStorefrontBatch'))));
    return response.data;
  }

  async reserveInventory(payload: any): Promise<{ id: string }> {
    const response = await firstValueFrom(
      this.httpService
        .post(`${this.baseUrl}/reservations`, payload, { timeout: TIMEOUT_MS })
        .pipe(catchError((err) => this.handleError(err, 'reserveInventory'))),
    );
    return response.data;
  }

  async checkAvailability(
    branchId: string,
    items: { variantId: string; quantity: number }[],
  ): Promise<{ variantId: string; available: number; requested: number }[]> {
    const response = await firstValueFrom(
      this.httpService
        .post(
          `${this.baseUrl}/reservations/check-availability`,
          { branchId, items },
          { timeout: TIMEOUT_MS },
        )
        .pipe(catchError((err) => this.handleError(err, 'checkAvailability'))),
    );
    return response.data;
  }

  async getVariant(
    variantId: string,
  ): Promise<{
    id: string;
    productId: string;
    sku: string;
    size: string;
    wholesalePrice: string;
    retailPrice: string | null;
    product: { id: string; name: string };
  }> {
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

  // Branch-scoped restock for exchanges: the returned pairs go back on the
  // branch's shelf. Identity and reference are set by the calling service.
  async restockForBranch(payload: {
    branchId: string;
    variantId: string;
    quantity: number;
    performedBy: string;
    reason?: string;
    referenceId?: string;
  }): Promise<void> {
    await firstValueFrom(
      this.httpService
        .post(`${this.baseUrl}/movements/restock`, payload, {
          timeout: TIMEOUT_MS,
        })
        .pipe(catchError((err) => this.handleError(err, 'restockForBranch'))),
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
      const data = error.response.data;

      // A 4xx here is inventory-service correctly rejecting the request
      // (insufficient stock, not found, bad input) — preserve the original
      // status and message rather than demoting it to a 500. Wrapping it as
      // InternalServerErrorException lost the real reason: the gateway's
      // proxy layer treats 5xx as "don't leak details" and replaces the
      // message with a generic "downstream service error" before it ever
      // reaches the employee app.
      if (status >= 400 && status < 500) {
        throw new HttpException(data?.message ?? data ?? 'Inventory request rejected', status);
      }

      throw new InternalServerErrorException(
        `Inventory ${operation} failed (${status})`,
      );
    }
    throw new ServiceUnavailableException(
      `Inventory service is unreachable during ${operation}`,
    );
  }
}
