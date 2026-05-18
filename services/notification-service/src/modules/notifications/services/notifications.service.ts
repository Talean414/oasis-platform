import { Injectable } from '@nestjs/common';
import { NotificationStatus, NotificationType } from '@oasis/prisma-notification';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../../prisma/prisma.service';
import { SendNotificationDto } from '../dto/send-notification.dto';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectPinoLogger(NotificationsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
  ) {}

  async createNotification(dto: SendNotificationDto) {
    // 1. Persist notification record first — gives us an ID to track
    const notification = await this.prisma.notification.create({
      data: {
        type: dto.type,
        recipient: dto.recipient,
        subject: dto.subject,
        message: dto.message,
        referenceId: dto.referenceId,
        status: NotificationStatus.PENDING,
      },
    });

    this.logger.info({
      event: 'notification.created',
      notificationId: notification.id,
      type: dto.type,
      recipient: dto.recipient,
    });

    // 2. Dispatch — fire-and-forget so the HTTP response is immediate.
    // Dispatch errors are caught and recorded via markAsFailed.
    this.dispatch(notification.id, dto).catch((err) => {
      this.logger.error(
        { event: 'notification.dispatch_failed', notificationId: notification.id, error: err?.message },
        'Notification dispatch failed',
      );
    });

    return notification;
  }

  private async dispatch(notificationId: string, dto: SendNotificationDto) {
    try {
      switch (dto.type) {
        case NotificationType.SMS:
          await this.sendSms(dto.recipient, dto.message);
          break;
        case NotificationType.EMAIL:
          await this.sendEmail(dto.recipient, dto.subject ?? '', dto.message);
          break;
        case NotificationType.PUSH:
          await this.sendPush(dto.recipient, dto.message);
          break;
        default:
          this.logger.warn(
            { event: 'notification.unknown_type', type: dto.type },
            'Unknown notification type — skipping dispatch',
          );
          return;
      }

      await this.markAsSent(notificationId);
    } catch (err: any) {
      await this.markAsFailed(notificationId, err?.message ?? 'Unknown dispatch error');
      throw err;
    }
  }

  // ── Provider stubs ─────────────────────────────────────────────────────────
  // These are ready to wire up — replace the logger.warn with real SDK calls.
  // Add provider credentials to env.validation.ts when implementing.

  private async sendSms(recipient: string, message: string) {
    // TODO: wire up Africa's Talking / Twilio / other SMS provider
    // Example: await africasTalking.SMS.send({ to: recipient, message })
    this.logger.warn(
      { event: 'notification.sms.stub', recipient },
      'SMS provider not configured — notification logged only',
    );
  }

  private async sendEmail(recipient: string, subject: string, message: string) {
    // TODO: wire up SendGrid / Resend / Nodemailer
    // Example: await resend.emails.send({ to: recipient, subject, html: message })
    this.logger.warn(
      { event: 'notification.email.stub', recipient, subject },
      'Email provider not configured — notification logged only',
    );
  }

  private async sendPush(recipient: string, message: string) {
    // TODO: wire up Firebase FCM / Expo push notifications
    this.logger.warn(
      { event: 'notification.push.stub', recipient },
      'Push provider not configured — notification logged only',
    );
  }

  // ── Status updates ─────────────────────────────────────────────────────────

  async markAsSent(notificationId: string) {
    return this.prisma.notification.update({
      where: { id: notificationId },
      data: { status: NotificationStatus.SENT },
    });
  }

  async markAsFailed(notificationId: string, error: string) {
    return this.prisma.notification.update({
      where: { id: notificationId },
      data: {
        status: NotificationStatus.FAILED,
        error,
        retries: { increment: 1 },
      },
    });
  }
}
