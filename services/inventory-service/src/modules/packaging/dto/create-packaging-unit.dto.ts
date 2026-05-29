import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

import { PackagingUnitType } from '@oasis/prisma-inventory';

export class CreatePackagingUnitDto {
  @IsString()
  productId!: string;

  // sizeGroupId scopes this packaging unit to a specific size group.
  // e.g. a sack of TN 370 "36-41" is different from a sack of TN 370 "40-45".
  @IsOptional()
  @IsString()
  sizeGroupId?: string;

  // Must match the Prisma enum exactly:
  // "SACK", "BOX", "DOZEN", "CARTON", "PACK", "BUNDLE"
  @IsEnum(PackagingUnitType)
  unitType!: PackagingUnitType;

  // Display name shown to staff e.g. "sack", "box", "dozen"
  @IsString()
  name!: string;

  // containsUnitId: points to the child PackagingUnit this unit holds.
  // Null means this unit holds pairs directly (leaf node).
  //
  // Examples:
  //   sack (containsUnitId → dozen.id, countOfChild 5)  → sack holds 5 dozens
  //   dozen (containsUnitId → null, countOfChild 12)    → dozen holds 12 pairs
  //   box (containsUnitId → null, countOfChild 24)      → box holds 24 pairs
  @IsOptional()
  @IsString()
  containsUnitId?: string;

  // How many children (or pairs, if leaf) this unit contains.
  @IsInt()
  @Min(1)
  countOfChild!: number;
}
