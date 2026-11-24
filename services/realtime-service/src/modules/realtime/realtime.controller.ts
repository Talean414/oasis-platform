import {
  Body,
  CanActivate,
  Controller,
  ExecutionContext,
  Injectable,
  Post,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RealtimeService } from './realtime.service';

// Internal-only guard — verifies the shared INTERNAL_API_KEY header.
// This prevents anyone who can reach port 3006 from injecting fake
// order/inventory events into all connected WebSocket clients.
@Injectable()
class InternalApiKeyGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-internal-api-key'];
    const expected = this.configService.get<string>('internalApiKey');

    if (!apiKey || apiKey !== expected) {
      throw new UnauthorizedException('Invalid internal API key');
    }
    return true;
  }
}

@Controller('realtime')
@UseGuards(InternalApiKeyGuard)
export class RealtimeController {
  constructor(
    private readonly realtimeService: RealtimeService,
    private readonly configService: ConfigService,
  ) {}

  @Post('order-created')
  orderCreated(@Body() body: { branchId: string; order: any }) {
    this.realtimeService.emitOrderCreated(body.branchId, body.order);
    return { ok: true };
  }

  @Post('inventory-updated')
  inventoryUpdated(@Body() body: { branchId?: string; payload: any }) {
    this.realtimeService.emitInventoryUpdated('*', body.payload);
    return { ok: true };
  }

  @Post('order-status')
  orderStatus(
    @Body()
    body: {
      branchId: string;
      status: 'APPROVED' | 'COMPLETED' | 'REJECTED' | 'CANCELLED' | 'ON_HOLD';
      payload: any;
    },
  ) {
    switch (body.status) {
      case 'APPROVED':
        this.realtimeService.emitOrderApproved(body.branchId, body.payload);
        break;
      case 'COMPLETED':
        this.realtimeService.emitOrderCompleted(body.branchId, body.payload);
        break;
      case 'REJECTED':
        this.realtimeService.emitOrderRejected(body.branchId, body.payload);
        break;
      case 'CANCELLED':
        this.realtimeService.emitOrderCancelled(body.branchId, body.payload);
        break;
      case 'ON_HOLD':
        this.realtimeService.emitOrderOnHold(body.branchId, body.payload);
        break;
    }
    return { ok: true };
  }
}
