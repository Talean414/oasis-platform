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

  // Set by the gateway from the caller's JWT — used to enforce that only
  // SUPER_ADMIN or the order's own branch can approve/reject it.
  @IsOptional()
  @IsString()
  requestingUserBranchId?: string;

  @IsOptional()
  @IsString()
  requestingUserRole?: string;
}
