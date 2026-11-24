import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { DeliveryPackingService } from '../services/delivery-packing.service';

// Internal endpoint; access control and audit identity are set at the gateway.
@Controller('delivery-packing')
export class DeliveryPackingController {
  constructor(private readonly service: DeliveryPackingService) {}
  @Post('batch') getMany(@Body() body: unknown) { return this.service.getMany(body); }
  @Get(':variantId') get(@Param('variantId') id: string) { return this.service.get(id); }
  @Put(':variantId') set(@Param('variantId') id: string, @Body() body: unknown) { return this.service.set(id, body); }
}
