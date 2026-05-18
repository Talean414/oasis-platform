import { IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateEmployeeDto {
  @IsUUID()
  authUserId!: string;

  @IsString()
  firstName!: string;

  @IsString()
  lastName!: string;

  @IsOptional()
  @IsString()
  nationalId?: string;

  @IsOptional()
  @IsString()
  phoneNumber?: string;
}
