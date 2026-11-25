import { Module } from '@nestjs/common';
import { GlobalInventoryModule } from '../global-inventory/global-inventory.module';
import { ProductsController } from './controllers/products.controller';
import { ProductsService } from './services/products.service';
import { DeliveryPackingController } from './controllers/delivery-packing.controller';
import { DeliveryPackingService } from './services/delivery-packing.service';
import { StorefrontPricingService } from './services/storefront-pricing.service';
import { StorefrontPricingController } from './controllers/storefront-pricing.controller';
import { ProductMediaController } from './controllers/product-media.controller';
import { ProductMediaService } from './services/product-media.service';
import { MediaStorageProvider } from './services/media-storage.provider';

@Module({
  imports: [GlobalInventoryModule],
  controllers: [ProductsController, ProductMediaController, DeliveryPackingController, StorefrontPricingController],
  providers: [ProductsService, ProductMediaService, MediaStorageProvider, DeliveryPackingService, StorefrontPricingService],
  exports: [ProductsService],
})
export class ProductsModule {}
