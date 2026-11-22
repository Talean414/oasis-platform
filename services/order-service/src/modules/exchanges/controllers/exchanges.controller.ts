import { Body, Controller, Param, Post } from '@nestjs/common';
import { CreateExchangeDto } from '../dto/create-exchange.dto';
import { ExchangesService } from '../services/exchanges.service';

// Exchange flow (Step 8, D11: exchange only — never a refund). Identity and
// branch scope arrive on the DTO as requestingUserRole / requestingUserBranchId
// / recordedBy / employeeId, all set by the gateway from the caller's JWT.
@Controller()
export class ExchangesController {
  constructor(private readonly exchanges: ExchangesService) {}

  // Returns returned lines to SHELF stock, creates the zero-value replacement
  // order against the original, and moves the replacement stock out.
  @Post('orders/:orderId/exchange')
  async createExchange(
    @Param('orderId') orderId: string,
    @Body() dto: CreateExchangeDto,
  ) {
    return this.exchanges.createExchange(orderId, dto);
  }
}
