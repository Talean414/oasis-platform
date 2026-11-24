import { Module } from '@nestjs/common';
import { DeliveryController } from './delivery.controller';
import { DeliveryService } from './delivery.service';
import { StorefrontSettingsController } from './storefront-settings.controller';
import { StorefrontSettingsService } from './storefront-settings.service';
import { DeliveryRouteEngineController } from './delivery-route-engine.controller';
import { DeliveryRouteEngineService } from './delivery-route-engine.service';
import { DeliveryStationImportService } from './delivery-station-import.service';
import { DeliveryZoneCardsService } from './delivery-zone-cards.service';
import { DeliveryZoneImportService } from './delivery-zone-import.service';
import { DeliveryStationOptionsService } from './delivery-station-options.service';

@Module({ controllers: [DeliveryController, StorefrontSettingsController, DeliveryRouteEngineController], providers: [DeliveryService, StorefrontSettingsService, DeliveryRouteEngineService, DeliveryStationImportService, DeliveryZoneCardsService, DeliveryZoneImportService, DeliveryStationOptionsService], exports: [DeliveryService, StorefrontSettingsService, DeliveryZoneCardsService] })
export class DeliveryModule {}
