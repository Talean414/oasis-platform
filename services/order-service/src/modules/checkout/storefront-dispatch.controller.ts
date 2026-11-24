import { Body, Controller, Get, Header, Param, Put, Query } from '@nestjs/common';
import { StorefrontDispatchService } from './storefront-dispatch.service';

// Internal network only. Gateway authenticates and scopes admins.
@Controller('storefront/dispatch')
export class StorefrontDispatchController {
  constructor(private readonly dispatch: StorefrontDispatchService) {}
  @Get() @Header('Cache-Control', 'no-store') list(@Query('cursor') cursor?: string) { return this.dispatch.list(cursor); }
  @Get(':orderId') @Header('Cache-Control', 'no-store') get(@Param('orderId') id: string) { return this.dispatch.get(id); }
  @Get(':orderId/photo') @Header('Cache-Control', 'no-store') @Header('X-Content-Type-Options', 'nosniff') photo(@Param('orderId') id: string) { return this.dispatch.photo(id); }
  @Put(':orderId') update(@Param('orderId') id: string, @Body() body: unknown) { return this.dispatch.update(id, body); }
}
