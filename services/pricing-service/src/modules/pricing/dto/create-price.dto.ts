import { PricingType } from '@oasis/prisma-pricing';
import { IsEnum, IsNumber, IsOptional, IsString, IsUUID, Min } from 'class-validator';

export class CreatePriceDto {
  @IsString()
  //@IsUUID()
  branchId!: string;

  @IsUUID()
  productId!: string;

  @IsEnum(PricingType)
  pricingType!: PricingType;

  @IsNumber()
  @Min(0)
  amount!: number;

  @IsUUID()
  createdBy!: string;

  @IsOptional()
  @IsString()
  reason?: string;
}
