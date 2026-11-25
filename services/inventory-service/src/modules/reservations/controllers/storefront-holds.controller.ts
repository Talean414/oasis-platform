import { Body, Controller, Param, Post } from '@nestjs/common';
import { StorefrontHoldsService } from '../services/storefront-holds.service';

// Internal service API only; not routed by the public gateway.
@Controller('internal/storefront-holds')
export class StorefrontHoldsController {
  constructor(private readonly holds: StorefrontHoldsService) {}
  @Post() reserve(@Body() body: unknown) { return this.holds.reserve(body); }
  @Post(':batchId/verify') verify(@Param('batchId') id: string, @Body() body: any) { return this.holds.verify({ batchId: id, items: body?.items }); }
  @Post(':batchId/cancel') cancel(@Param('batchId') id: string) { return this.holds.release(id); }
  @Post(':batchId/complete') complete(@Param('batchId') id: string, @Body() body: any) { return this.holds.complete({ batchId: id, items: body?.items }); }
}
