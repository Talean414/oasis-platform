import {
  IsInt,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

// Internal endpoint used by other services (e.g. the exchange flow in
// order-service): resolve the branch's SHELF StockLocation and record a
// RETURN movement. The caller never sees or sends a locationId, so a restock
// can never land in the wrong place by mistake.
export class RestockForBranchDto {
  @IsString()
  branchId!: string;

  @IsString()
  variantId!: string;

  // Pairs.
  @IsInt()
  @Min(1)
  quantity!: number;

  // The person performing the exchange/return. Set by the calling service
  // from the authenticated caller — never from an end-user body.
  @IsString()
  performedBy!: string;

  @IsOptional()
  @IsString()
  reason?: string;

  // e.g. the id of the order being exchanged against — recorded for audit.
  @IsOptional()
  @IsString()
  referenceId?: string;
}
