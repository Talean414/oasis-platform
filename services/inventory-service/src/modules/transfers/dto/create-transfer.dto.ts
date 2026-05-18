import {
    IsInt,
    IsOptional,
    IsString,
    Min,
} from 'class-validator';

export class CreateTransferDto {
  @IsOptional()
  @IsString()
  sourceBranchId?: string;

  @IsString()
  destinationBranchId!: string;

  @IsString()
  productId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsString()
  performedBy!: string;

  @IsOptional()
  @IsString()
  reason?: string;
}
