import {
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateOrderItemDto {
  @IsString()
  productId!: string;

  // variantId identifies the specific size sold.
  // Required going forward; order-service uses this for stock operations.
  @IsString()
  variantId!: string;

  // variantSku is the size-specific SKU e.g. "TN-190-42".
  @IsString()
  variantSku!: string;

  // size for display and audit trail e.g. "42".
  @IsString()
  size!: string;

  // productSku kept as optional for backward compatibility with
  // any existing queued orders that were built before this migration.
  // Will be removed in a future cleanup pass.
  @IsOptional()
  @IsString()
  productSku?: string;

  @IsString()
  productName!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsNumber()
  wholesalePrice!: number;

  @IsOptional()
  @IsNumber()
  retailPrice?: number;

  @IsNumber()
  selectedPrice!: number;
}
