import { Body, Controller, HttpCode, Param, Post } from '@nestjs/common';

import { InitiateStkDto } from '../dto/initiate-stk.dto';
import { MpesaPaymentsService } from '../services/mpesa-payments.service';

/**
 * Internal KCB Buni endpoints. The gateway guards the initiate route by role
 * and feature flag; the callback and IPN routes are unauthenticated (Buni
 * calls them) — see MpesaPaymentsService for how they are handled.
 */
@Controller('payments/mpesa')
export class MpesaController {
  constructor(private readonly mpesaPaymentsService: MpesaPaymentsService) {}

  @Post(':orderId/stkpush')
  @HttpCode(200)
  initiate(@Param('orderId') orderId: string, @Body() dto: InitiateStkDto) {
    return this.mpesaPaymentsService.initiateStkPush(orderId, dto);
  }

  // Register this URL in the Buni dashboard as the STK callback:
  //   <APP_BASE_URL>/api/payments/mpesa/callback
  @Post('callback')
  @HttpCode(200)
  callback(@Body() body: unknown) {
    return this.mpesaPaymentsService.handleStkCallback(body);
  }

  // Register this URL in the Buni dashboard as the IPN endpoint:
  //   <APP_BASE_URL>/api/payments/kcb/ipn
  // Log-only for now — see MpesaPaymentsService.handleIpn.
  @Post('ipn')
  @HttpCode(200)
  ipn(@Body() body: unknown) {
    return this.mpesaPaymentsService.handleIpn(body);
  }
}
