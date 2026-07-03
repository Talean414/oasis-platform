import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { CreateOrderDto } from '../dto/create-order.dto';
import { OrdersService } from '../services/orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async createOrder(@Body() dto: CreateOrderDto) {
    return this.ordersService.createOrder(dto);
  }

  // Admin fetches the order queue — filterable by branchId and status.
  // Also used for an individual employee's own order history (employeeId +
  // since) — the gateway is responsible for scoping employeeId to the
  // caller's own record so one employee can't query another's orders.
  @Get()
  async getOrders(
    @Query('branchId') branchId?: string,
    @Query('employeeId') employeeId?: string,
    @Query('status') status?: OrderStatus,
    @Query('since') since?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    return this.ordersService.getOrders({
      branchId,
      employeeId,
      status,
      since,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    });
  }
}
