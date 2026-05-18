import {
  IsEmail,
  IsIn,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class LoginDto {
  @IsEmail()
  email!: string;

  // Min prevents empty-string timing attacks
  // Max prevents argon2 DoS
  @IsString()
  @MinLength(8)
  @MaxLength(128)
  password!: string;

  // Branch slug/string identifier
  // Examples:
  // kisii
  // nairobi_cbd
  // kisumu_wholesale
  @IsString()
  @MinLength(2)
  @MaxLength(64)
  @Matches(/^[a-z0-9_]+$/, {
    message:
      'branchId must contain only lowercase letters, numbers, and underscores',
  })
  branchId!: string;

  @IsString()
  @MinLength(8)
  @MaxLength(256)
  deviceFingerprint!: string;

  @IsIn(['android', 'ios', 'web'])
  platform!: string;
}
