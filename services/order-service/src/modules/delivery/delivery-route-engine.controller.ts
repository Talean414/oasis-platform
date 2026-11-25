import { Body, Controller, Get, Header, Param, Post, Put, Query } from '@nestjs/common';
import { DeliveryRouteEngineService } from './delivery-route-engine.service';
import { DeliveryStationImportService } from './delivery-station-import.service';
import { DeliveryZoneCardsService } from './delivery-zone-cards.service';
import { DeliveryZoneImportService } from './delivery-zone-import.service';
import { DeliveryStationOptionsService } from './delivery-station-options.service';

// Internal service only. The gateway owns public safety gates and admin scope.
@Controller('delivery/route-engine')
export class DeliveryRouteEngineController {
  constructor(private readonly engine: DeliveryRouteEngineService, private readonly stationImport: DeliveryStationImportService, private readonly zoneCards: DeliveryZoneCardsService, private readonly zoneImport: DeliveryZoneImportService, private readonly stationOptions: DeliveryStationOptionsService) {}
  @Get('station-options') @Header('Cache-Control', 'no-store') stationList(@Query('cursor') cursor?: string) { return this.stationOptions.list(cursor); }
  @Put('station-options/:id') updateStationOptions(@Param('id') id: string, @Body() body: unknown) { return this.stationOptions.update(id, body); }
  @Post('zone-import') importZone(@Body() body: unknown) { return this.zoneImport.import(body); }
  @Put('routes/:id/active') setRouteActive(@Param('id') id: string, @Body() body: unknown) { return this.engine.setRouteActive(id, body); }
  @Put('carriers/:id/active') setCarrierActive(@Param('id') id: string, @Body() body: unknown) { return this.zoneCards.setCarrierActive(id, body); }
  @Post('zone-estimate') estimateZone(@Body() body: unknown) { return this.zoneCards.estimate(body); }
  @Get('zone-cards') @Header('Cache-Control', 'no-store') listZoneCards() { return this.zoneCards.list(); }
  @Put('zone-cards/:carrierId/:zone') replaceZoneCard(@Param('carrierId') id: string, @Param('zone') zone: string, @Body() body: unknown) { return this.zoneCards.replace(id, zone, body); }
  @Post('stations/import') importStations(@Body() body: unknown) { return this.stationImport.import(body); }
  @Get('locations') @Header('Cache-Control', 'no-store') locations() { return this.engine.listLocations(); }
  @Get('locations/:id/stations') @Header('Cache-Control', 'no-store') stations(@Param('id') id: string) { return this.engine.listStations(id); }
  @Get('rate-cards') @Header('Cache-Control', 'no-store') rateCards() { return this.engine.listRateCards(); }
  @Put('rate-cards/:id') replaceRates(@Param('id') id: string, @Body() body: unknown) { return this.engine.replaceRates(id, body); }
}
