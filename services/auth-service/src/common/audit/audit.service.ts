import { Injectable } from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';

export interface AuditEvent {
  type: string;
  userId?: string;
  sessionId?: string;
  branchId?: string;
  ip?: string;
  severity?: 'info' | 'warn' | 'error';
  metadata?: Record<string, unknown>;
}

@Injectable()
export class AuditService {
  constructor(
    @InjectPinoLogger(AuditService.name)
    private readonly logger: PinoLogger,
  ) {}

  emit(event: AuditEvent): void {
    const payload = {
      audit: true,
      ...event,
      timestamp: new Date().toISOString(),
    };

    const severity = event.severity ?? 'info';

    if (severity === 'warn') {
      this.logger.warn(payload);
    } else if (severity === 'error') {
      this.logger.error(payload);
    } else {
      this.logger.info(payload);
    }
  }
}
