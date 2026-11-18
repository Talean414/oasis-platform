import { IsIn, IsOptional, IsString, Matches } from 'class-validator';

// Only cash is accepted for now. M-Pesa and card are added with S10.
export class RecordPaymentDto {
  @IsIn(['CASH'])
  method!: 'CASH';

  // Typed as a string so the amount is never a float. Examples: "1000", "1000.50".
  @IsString()
  @Matches(/^\d+(\.\d{1,2})?$/, {
    message: 'amountTendered must be an amount in KES, for example 1000 or 1000.50',
  })
  amountTendered!: string;

  // Set by the gateway from the caller's JWT.
  @IsString()
  recordedBy!: string;

  @IsOptional()
  @IsString()
  requestingUserBranchId?: string;

  @IsOptional()
  @IsString()
  requestingUserRole?: string;
}
