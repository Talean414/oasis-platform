import {
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateTransferDto {
  // variantId replaces productId — transfers are per size.
  @IsString()
  variantId!: string;

  // sourceBranchId is optional — omit for warehouse-to-branch transfers.
  @IsOptional()
  @IsString()
  sourceBranchId?: string;

  @IsString()
  destinationBranchId!: string;

  // quantity is pairs for shelf-to-shelf transfers.
  @IsInt()
  @Min(1)
  quantity!: number;

  @IsOptional()
  @IsString()
  performedBy?: string;

  @IsOptional()
  @IsString()
  reason?: string;
}
