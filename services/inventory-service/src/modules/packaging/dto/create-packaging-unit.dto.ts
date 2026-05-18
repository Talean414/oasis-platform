import {
  IsEnum,
  IsInt,
  IsString,
  Min,
} from 'class-validator';

import { PackagingUnitType } from '@oasis/prisma-inventory';

export class CreatePackagingUnitDto {
  @IsString()
  productId!: string;

  @IsEnum(PackagingUnitType)
  unitType!: PackagingUnitType;

  @IsString()
  unitName!: string;

  @IsInt()
  @Min(1)
  quantityPerUnit!: number;
}
