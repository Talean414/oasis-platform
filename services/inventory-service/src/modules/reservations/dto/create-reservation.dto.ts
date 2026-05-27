import {
  IsDateString,
  IsInt,
  IsString,
  Min,
} from 'class-validator';

export class CreateReservationDto {
  // branchId is still accepted so the service can resolve the SHELF location.
  // The service internally converts branchId → locationId.
  @IsString()
  branchId!: string;

  // variantId replaces productId — reservations are per size.
  @IsString()
  variantId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsString()
  referenceId!: string;

  @IsString()
  createdBy!: string;

  @IsDateString()
  expiresAt!: string;
}
