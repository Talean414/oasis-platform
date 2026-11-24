import { IsOptional, IsString } from 'class-validator';

export class InitiateStkDto {
  // Kenyan phone number, any common format — normalised server-side.
  @IsString()
  phone!: string;

  // Set by the gateway from the caller's JWT.
  @IsString()
  recordedBy!: string;

  @IsOptional()
  @IsString()
  requestingUserRole?: string;

  @IsOptional()
  @IsString()
  requestingUserBranchId?: string;
}
