import {
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

// Transfer packaged units (sacks/boxes) from warehouse to branch back store.
export class CreatePackagedTransferDto {
  @IsString()
  productId!: string;

  @IsString()
  sizeGroupId!: string;

  @IsString()
  packagingUnitId!: string;

  @IsInt()
  @Min(1)
  unitCount!: number;

  @IsString()
  destinationBranchId!: string;

  @IsOptional()
  @IsString()
  reason?: string;

  @IsOptional()
  @IsString()
  performedBy?: string;
}
