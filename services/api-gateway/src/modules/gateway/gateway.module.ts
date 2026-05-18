import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { AuthProxyService } from '../../proxies/auth-proxy.service';
import { EmployeeProxyService } from '../../proxies/employee-proxy.service';
import { InventoryProxyService } from '../../proxies/inventory-proxy.service';
import { OrdersProxyService } from '../../proxies/orders-proxy.service';
import { PricingProxyService } from '../../proxies/pricing-proxy.service';
import { GatewayController } from './gateway.controller';

@Module({
  imports: [
    HttpModule.register({
      timeout: 8_000,
      maxRedirects: 3,
    }),
  ],
  controllers: [GatewayController],
  providers: [
    AuthProxyService,
    OrdersProxyService,
    InventoryProxyService,
    PricingProxyService,
    EmployeeProxyService,
  ],
})
export class GatewayModule {}
