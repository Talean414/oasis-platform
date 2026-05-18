import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdatePriceDto {
  @IsNumber()
  @Min(0)
  amount!: number;

  // @IsUUID()
  @IsString()
  changedBy!: string;

  @IsOptional()
  @IsString()
  reason?: string;
}
