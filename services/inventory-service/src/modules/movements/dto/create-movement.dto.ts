import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import { InventoryMovementType } from '@oasis/prisma-inventory';

export class CreateMovementDto {
  @IsString()
  branchId!: string;

  @IsString()
  productId!: string;

  @IsEnum(InventoryMovementType)
  type!: InventoryMovementType;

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
}
