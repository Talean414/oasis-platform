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

  // Variant fields — optional for backward compatibility with queued orders
  // that were created before the Phase 5 migration. All new orders from
  // Phase 5 onwards populate these fields.
  @IsOptional()
  @IsString()
  variantId?: string;

  @IsOptional()
  @IsString()
  variantSku?: string;

  @IsOptional()
  @IsString()
  size?: string;

  // productSku kept as optional — old queued orders may have it, new orders
  // fall back to variantSku in orders.service.ts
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

  // Why the charged price differs from the listed price (negotiation).
  // Optional; stored on the line for audit when present.
  @IsOptional()
  @IsString()
  overrideReason?: string;
}
