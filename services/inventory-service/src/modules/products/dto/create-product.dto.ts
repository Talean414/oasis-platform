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

  // Initial SKU and price — used to create the first DEFAULT variant.
  // Once staff configure a real size run via the admin panel, proper
  // size variants replace this DEFAULT variant.
  @IsString()
  sku!: string;

  @IsNumber()
  @Min(0)
  price!: number;

  // Optional size run — if provided, size variants are generated immediately.
  // If omitted, a single DEFAULT variant is created (transitional state).
  @IsOptional()
  @IsInt()
  @Min(1)
  sizeRunMin?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  sizeRunMax?: number;
}
