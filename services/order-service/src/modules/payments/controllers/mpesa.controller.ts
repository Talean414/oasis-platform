import { Body, Controller, HttpCode, Param, Post, Query, Req, Headers } from '@nestjs/common';

import { InitiateStkDto } from '../dto/initiate-stk.dto';
import { MpesaPaymentsService } from '../services/mpesa-payments.service';

/**
 * Internal KCB Buni endpoints. The gateway guards the initiate route by role
 * and feature flag; the callback and IPN routes are unauthenticated (Buni
 * calls them) — see MpesaPaymentsService for how they are handled.
 *
 * Signature note: the IPN route verifies KCB's RSA-SHA256 `Signature` header
 * against the raw request bytes, which is why this service is created with
 * `rawBody: true`. The STK callback route is unsigned by design and gated by
 * a capability token (KCB_STK_CALLBACK_TOKEN) — Buni's callbackUrl echoes
 * whatever we appended to it.
 */
@Controller('payments/mpesa')
export class MpesaController {
  constructor(private readonly mpesaPaymentsService: MpesaPaymentsService) {}

  @Post(':orderId/stkpush')
  @HttpCode(200)
  initiate(@Param('orderId') orderId: string, @Body() dto: InitiateStkDto) {
    return this.mpesaPaymentsService.initiateStkPush(orderId, dto);
  }

  // Register this URL in the Buni dashboard as the STK callback. When
  // KCB_STK_CALLBACK_TOKEN is set, initiation appends ?token=<secret> —
  // register exactly the URL the service sends to Buni (check the logs or
  // set KCB_STK_CALLBACK_TOKEN to a known value and append it yourself):
  //   <APP_BASE_URL>/api/payments/mpesa/callback?token=<secret>
  @Post('callback')
  @HttpCode(200)
  callback(@Body() body: unknown, @Query('token') token?: string) {
    return this.mpesaPaymentsService.handleStkCallback(body, token);
  }

  // Register this URL in the Buni dashboard as the IPN endpoint:
  //   <APP_BASE_URL>/api/payments/kcb/ipn
  @Post('ipn')
  @HttpCode(200)
  ipn(@Req() req: any, @Headers('signature') signature?: string) {
    const rawBody: Buffer | undefined = (req as any)?.rawBody;
    let body: unknown;
    try {
      body = typeof req.body === 'object' && req.body !== null ? req.body : JSON.parse(rawBody?.toString('utf8') ?? '{}');
    } catch {
      body = {};
    }
    return this.mpesaPaymentsService.handleIpn({ rawBody, signature, body });
  }
}
