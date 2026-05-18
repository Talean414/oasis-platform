import { BranchRole } from '@oasis/prisma-employee';
import {
  IsBoolean,
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateAssignmentDto {
  @IsString()
  employeeId!: string;

  @IsString()
  branchId!: string;

  @IsEnum(BranchRole)
  role!: BranchRole;

  @IsString()
  assignedBy!: string;

  @IsDateString()
  startsAt!: string;

  @IsOptional()
  @IsDateString()
  endsAt?: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
}
