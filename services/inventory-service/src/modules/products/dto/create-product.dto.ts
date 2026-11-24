import { ProductCategory } from '@oasis/prisma-inventory';
import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(ProductCategory)
  category?: ProductCategory;

  // Base SKU — used as prefix for size variant SKUs e.g. TN190 → TN190-36-41-36
  @IsString()
  sku!: string;

  @IsNumber()
  @Min(0)
  wholesalePrice!: number;

  @IsNumber()
  @Min(0)
  retailPrice!: number;

  // Optional size run — if provided, size variants are generated immediately.
  @IsOptional()
  @IsInt()
  @Min(1)
  sizeRunMin?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  sizeRunMax?: number;

  // Art number — the company-issued, product-level number (e.g. "TN 190").
  // Distinct from variant SKUs (internal per-variant fcodes).
  @IsOptional()
  @IsString()
  @MaxLength(50)
  artNumber?: string;

  // Design — e.g. "Air Max 90".
  @IsOptional()
  @IsString()
  @MaxLength(200)
  design?: string;

  // Comma-separated colourways, e.g. "Black/White, Red".
  // Temporary until colours are promoted to a table (storefront step).
  @IsOptional()
  @IsString()
  @MaxLength(500)
  colours?: string;

  // Comma-separated image URLs, first = primary.
  // Temporary until images are promoted to a table (storefront step).
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  images?: string;
}
