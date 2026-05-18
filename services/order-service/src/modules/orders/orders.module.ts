import { Module } from '@nestjs/common';

import { ClientsModule } from '../../common/clients/client.module';

import { OrdersController } from './controllers/orders.controller';
import { OrdersService } from './services/orders.service';


@Module({
  imports: [ClientsModule],

  providers: [
    OrdersService,
  ],

  exports: [
    OrdersService,
  ],

  controllers: [
    OrdersController,
  ],
})
export class OrdersModule {}
