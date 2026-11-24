import { Module } from '@nestjs/common';
import { GlobalInventoryModule } from '../global-inventory/global-inventory.module';
import { ProductsController } from './controllers/products.controller';
import { ProductsService } from './services/products.service';
import { DeliveryPackingController } from './controllers/delivery-packing.controller';
import { DeliveryPackingService } from './services/delivery-packing.service';
import { StorefrontPricingService } from './services/storefront-pricing.service';
import { StorefrontPricingController } from './controllers/storefront-pricing.controller';

@Module({
  imports: [GlobalInventoryModule],
  controllers: [ProductsController, DeliveryPackingController, StorefrontPricingController],
  providers: [ProductsService, DeliveryPackingService, StorefrontPricingService],
  exports: [ProductsService],
})
export class ProductsModule {}
