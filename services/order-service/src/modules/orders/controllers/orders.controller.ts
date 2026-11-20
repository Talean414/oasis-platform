import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { CreateOrderDto } from '../dto/create-order.dto';
import { RecordPaymentDto } from '../dto/record-payment.dto';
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

  // Audit for a time window: sales, voids, holds, exceptions, and cash per employee.
  // Declared before ':orderId' so 'audit' is not read as an order id.
  @Get('audit')
  async getAudit(
    @Query('branchId') branchId?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('requestingUserRole') requestingUserRole?: string,
    @Query('requestingUserBranchId') requestingUserBranchId?: string,
  ) {
    return this.ordersService.getAudit({
      branchId,
      from,
      to,
      requestingUserRole,
      requestingUserBranchId,
    });
  }

  // Receipt for a complete sale: lines, VAT inside the total, payments, change.
  @Get(':orderId/receipt')
  async getReceipt(
    @Param('orderId') orderId: string,
    @Query('requestingUserRole') requestingUserRole?: string,
    @Query('requestingUserBranchId') requestingUserBranchId?: string,
  ) {
    return this.ordersService.getReceipt(orderId, { requestingUserRole, requestingUserBranchId });
  }

  // One order with its items, payments, amount paid and balance due.
  @Get(':orderId')
  async getOrder(
    @Param('orderId') orderId: string,
    @Query('requestingUserRole') requestingUserRole?: string,
    @Query('requestingUserBranchId') requestingUserBranchId?: string,
  ) {
    return this.ordersService.getOrder(orderId, {
      requestingUserRole,
      requestingUserBranchId,
    });
  }

  // Takes a tender against an order. Returns the payment, the change due back
  // to the customer, and the balance still owed.
  @Post(':orderId/payments')
  async recordPayment(
    @Param('orderId') orderId: string,
    @Body() dto: RecordPaymentDto,
  ) {
    return this.ordersService.recordCashPayment(orderId, dto);
  }
}
