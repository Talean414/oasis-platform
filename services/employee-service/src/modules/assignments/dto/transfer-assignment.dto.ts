import { BranchRole } from '@oasis/prisma-employee';
import {
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class TransferAssignmentDto {
  @IsUUID()
  employeeId!: string;

  @IsUUID()
  newBranchId!: string;

  @IsEnum(BranchRole)
  role!: BranchRole;

  //@IsUUID()
  @IsString()
  assignedBy!: string;

  @IsOptional()
  @IsString()
  transferReason?: string;
}
