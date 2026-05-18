import { IsDateString, IsInt, IsString, IsUUID, Min } from 'class-validator';

export class CreateReservationDto {
  @IsString()
  //@IsUUID()
  branchId!: string;

  @IsUUID()
  productId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsString()
  referenceId!: string;

  @IsString()
  //@IsUUID()
  createdBy!: string;

  @IsDateString()
  expiresAt!: string;
}
