import { IsBoolean, IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class RequestDiscountDto {
  @IsIn(['LINE', 'ORDER'])
  scope!: 'LINE' | 'ORDER';

  // Required for LINE discounts. Must be empty for ORDER discounts.
  @IsOptional()
  @IsString()
  orderItemId?: string;

  @IsIn(['PERCENT', 'AMOUNT'])
  kind!: 'PERCENT' | 'AMOUNT';

  // Percent (e.g. "10") or KES (e.g. "150.00"). Checked by the service.
  @IsString()
  value!: string;

  @IsString()
  @MinLength(3)
  reason!: string;

  // Set by the gateway from the caller's JWT, not the body.
  @IsString()
  requestedBy!: string;

  @IsOptional()
  @IsString()
  requestingUserRole?: string;

  @IsOptional()
  @IsString()
  requestingUserBranchId?: string;
}

export class DecideDiscountDto {
  @IsIn(['APPROVED', 'REJECTED'])
  decision!: 'APPROVED' | 'REJECTED';

  @IsString()
  decidedBy!: string;

  @IsOptional()
  @IsString()
  decisionNote?: string;

  @IsOptional()
  @IsString()
  requestingUserRole?: string;

  @IsOptional()
  @IsString()
  requestingUserBranchId?: string;
}

export class SetThresholdDto {
  // Largest percent a discount may take without approval, e.g. "10".
  @IsString()
  maxPercent!: string;

  // Largest KES amount a discount may take without approval, e.g. "500".
  @IsString()
  maxAmount!: string;

  @IsString()
  updatedBy!: string;

  // true: discounts apply at once and a manager reviews them afterwards.
  @IsOptional()
  @IsBoolean()
  reviewAfter?: boolean;

  @IsOptional()
  @IsString()
  requestingUserRole?: string;

  @IsOptional()
  @IsString()
  requestingUserBranchId?: string;
}

export class ReviewDiscountDto {
  @IsString()
  reviewedBy!: string;

  @IsOptional()
  @IsString()
  reviewNote?: string;

  @IsOptional()
  @IsString()
  requestingUserRole?: string;

  @IsOptional()
  @IsString()
  requestingUserBranchId?: string;
}
