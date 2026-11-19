import { Module } from '@nestjs/common';

import { ClientsModule } from '../../common/clients/client.module';

import { OrdersController } from './controllers/orders.controller';
import { OrdersService } from './services/orders.service';
import { DiscountsController } from './controllers/discounts.controller';
import { DiscountsService } from './discounts.service';


@Module({
  imports: [ClientsModule],

  providers: [
    OrdersService,
    DiscountsService,
  ],

  exports: [
    OrdersService,
  ],

  controllers: [
    OrdersController,
    DiscountsController,
  ],
})
export class OrdersModule {}
