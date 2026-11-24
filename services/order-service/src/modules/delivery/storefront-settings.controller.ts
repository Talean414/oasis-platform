import { Body, Controller, Get, Put } from '@nestjs/common';
import { StorefrontSettingsService } from './storefront-settings.service';

// Internal-only: gateway supplies identity and enforces admin branch scope.
@Controller('storefront/settings')
export class StorefrontSettingsController {
  constructor(private readonly settings: StorefrontSettingsService) {}
  @Get() get() { return this.settings.get(); }
  @Put() update(@Body() input: unknown) { return this.settings.update(input); }
}
