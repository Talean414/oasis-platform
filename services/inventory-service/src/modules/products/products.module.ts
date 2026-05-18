import { Module } from '@nestjs/common';
import { GlobalInventoryModule } from '../global-inventory/global-inventory.module';
import { ProductsController } from './controllers/products.controller';
import { ProductsService } from './services/products.service';

@Module({
  imports: [GlobalInventoryModule],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}
