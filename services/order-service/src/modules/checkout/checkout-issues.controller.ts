import { Controller, Get, Header } from '@nestjs/common';
import { CheckoutIssuesService } from './checkout-issues.service';

// Internal service only: the gateway enforces authentication and branch scope.
@Controller('storefront/checkout/issues')
export class CheckoutIssuesController {
  constructor(private readonly issues: CheckoutIssuesService) {}
  @Get() @Header('Cache-Control', 'no-store') list() { return this.issues.list(); }
}
