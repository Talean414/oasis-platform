import { NotificationType } from '@oasis/prisma-notification';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class SendNotificationDto {
  @IsEnum(NotificationType) // was @IsEnum! — invalid syntax, non-null assertion on decorator
  type!: NotificationType;

  @IsString()
  recipient!: string;

  @IsOptional()
  @IsString()
  subject?: string;

  @IsString()
  message!: string;

  @IsOptional()
  @IsString()
  referenceId?: string;
}
