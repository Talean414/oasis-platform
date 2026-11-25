import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';

// A line of the ORIGINAL sale being returned for exchange.
export class ExchangeReturnLineDto {
  @IsString()
  orderItemId!: string;

  // Pairs to exchange on this line. Cannot exceed the line's remaining
  // (un-exchanged) quantity.
  @IsInt()
  @Min(1)
  quantity!: number;
}

// A line going OUT as the replacement. Prices are never taken from the
// client — the service resolves them from inventory-service.
export class ExchangeReplacementItemDto {
  @IsString()
  variantId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;
}

export class CreateExchangeDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ExchangeReturnLineDto)
  lines!: ExchangeReturnLineDto[];

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ExchangeReplacementItemDto)
  items!: ExchangeReplacementItemDto[];

  @IsOptional()
  @IsString()
  @MaxLength(280)
  reason?: string;

  // Identity — set by the gateway from the caller's JWT, never from the
  // end-user body. employeeId is the performer's employee record id where
  // the caller is an employee, else the auth user id.
  @IsString()
  employeeId!: string;

  @IsString()
  recordedBy!: string;

  @IsOptional()
  @IsString()
  requestingUserRole?: string;

  @IsOptional()
  @IsString()
  requestingUserBranchId?: string;
}
