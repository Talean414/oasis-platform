import { Body, Controller, HttpCode, Param, Post } from '@nestjs/common';

import { InitiateStkDto } from '../dto/initiate-stk.dto';
import { MpesaPaymentsService } from '../services/mpesa-payments.service';

/**
 * Internal M-Pesa endpoints. The gateway guards the initiate route by role
 * and feature flag; the callback route is intentionally unauthenticated
 * (Safaricom calls it) — its body is verified against the Daraja query
 * endpoint inside the service before anything is recorded.
 */
@Controller('payments/mpesa')
export class MpesaController {
  constructor(private readonly mpesaPaymentsService: MpesaPaymentsService) {}

  @Post(':orderId/stkpush')
  @HttpCode(200)
  initiate(@Param('orderId') orderId: string, @Body() dto: InitiateStkDto) {
    return this.mpesaPaymentsService.initiateStkPush(orderId, dto);
  }

  @Post('callback')
  @HttpCode(200)
  callback(@Body() body: unknown) {
    return this.mpesaPaymentsService.handleStkCallback(body);
  }
}
