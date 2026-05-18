import { IsNumber, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator';

export class CreateRecommendedPriceDto {
  @IsString()
  //@IsUUID()
  branchId!: string;

  @IsUUID()
  productId!: string;

  @IsNumber()
  @Min(0)
  recommendedAmount!: number;

  @IsNumber()
  @Min(0)
  @Max(1)
  confidenceScore!: number;

  @IsString()
  generatedBy!: string;

  @IsOptional()
  @IsString()
  reason?: string;
}
