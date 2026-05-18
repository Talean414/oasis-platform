import {
    Body,
    Controller,
    Post,
} from '@nestjs/common';

import { SendNotificationDto } from '../dto/send-notification.dto';

import { NotificationsService } from '../services/notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(
    private readonly notificationsService:
      NotificationsService,
  ) {}

  @Post()
  async sendNotification(
    @Body()
    dto: SendNotificationDto,
  ) {
    return this.notificationsService.createNotification(
      dto,
    );
  }
}
