import { Module } from '@nestjs/common';

import { ClientsModule } from '../../common/clients/client.module';

import { OrdersController } from './controllers/orders.controller';
import { OrdersService } from './services/orders.service';
import { DiscountsController } from './controllers/discounts.controller';
import { DiscountsService } from './discounts.service';
import { ExchangesController } from '../exchanges/controllers/exchanges.controller';
import { ExchangesService } from '../exchanges/services/exchanges.service';


@Module({
  imports: [ClientsModule],

  providers: [
    OrdersService,
    DiscountsService,
    ExchangesService,
  ],

  exports: [
    OrdersService,
  ],

  controllers: [
    OrdersController,
    DiscountsController,
    ExchangesController,
  ],
})
export class OrdersModule {}
