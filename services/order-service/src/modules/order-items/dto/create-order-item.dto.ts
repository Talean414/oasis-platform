import {
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateOrderItemDto {
  @IsString()
  productId!: string;

  @IsString()
  productSku!: string;

  @IsString()
  productName!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsNumber()
  wholesalePrice!: number;

  @IsOptional()
  @IsNumber()
  retailPrice?: number;

  @IsNumber()
  selectedPrice!: number;
}
