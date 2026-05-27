import { MovementType } from '@oasis/prisma-inventory';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateMovementDto {
  // locationId replaces branchId — the caller resolves branch+type to a
  // StockLocation UUID before calling this service.
  @IsString()
  locationId!: string;

  // variantId replaces productId — movements are per size, not per product.
  @IsString()
  variantId!: string;

  @IsEnum(MovementType)
  type!: MovementType;

  // quantity is always pairs for SHELF movements;
  // whole units for PACKAGED movements (PURCHASE, WAREHOUSE_TO_BRANCH).
  @IsInt()
  @Min(1)
  quantity!: number;

  @IsString()
  performedBy!: string;

  @IsOptional()
  @IsString()
  reason?: string;

  @IsOptional()
  @IsString()
  referenceId?: string;

  // Optional — set on CRACK_OPEN, PURCHASE, WAREHOUSE_TO_BRANCH to record
  // which packaging unit was used.
  @IsOptional()
  @IsString()
  packagingUnitId?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  packagingQty?: number;
}
