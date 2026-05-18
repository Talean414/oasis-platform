import { OrderStatus } from '@oasis/prisma-order';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class UpdateOrderStatusDto {
  @IsString()
  //@IsUUID()
  approvedBy!: string;

  @IsEnum(OrderStatus)
  status!: OrderStatus;

  @IsOptional()
  @IsString()
  reason?: string;
}
