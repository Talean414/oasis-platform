import { ProductCategory } from '@oasis/prisma-inventory';
import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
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
}
