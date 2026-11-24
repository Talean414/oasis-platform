import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { DeliveryService } from './delivery.service';

// Internal-only: authorization and boutique scoping are enforced at the gateway.
@Controller('delivery/config')
export class DeliveryController {
  constructor(private readonly delivery: DeliveryService) {}
  @Get() list() { return this.delivery.list(); }
  @Post('estimate') estimate(@Body() body: unknown) { return this.delivery.estimate(body); }
  @Post('channels') createChannel(@Body() body: unknown) { return this.delivery.createChannel(body); }
  @Put('channels/:id') updateChannel(@Param('id') id: string, @Body() body: unknown) { return this.delivery.updateChannel(id, body); }
  @Post('channels/:id/branches') createBranch(@Param('id') id: string, @Body() body: unknown) { return this.delivery.createBranch(id, body); }
  @Put('branches/:id') updateBranch(@Param('id') id: string, @Body() body: unknown) { return this.delivery.updateBranch(id, body); }
  @Put('branches/:id/tiers') replaceTiers(@Param('id') id: string, @Body() body: unknown) { return this.delivery.replaceTiers(id, body); }
}
