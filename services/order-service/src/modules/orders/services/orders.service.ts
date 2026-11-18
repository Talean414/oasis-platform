import { BadRequestException, Injectable } from '@nestjs/common';
import { OrderStatus } from '@oasis/prisma-order';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { InventoryClientService } from '../../../common/clients/inventory-client.service';
import { RealtimeClientService } from '../../../common/clients/realtime-client.service';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateOrderDto } from '../dto/create-order.dto';
import {
  centsToDecimal,
  lineTotalCents,
  subtotalCents,
} from '../../../common/order-totals';

@Injectable()
export class OrdersService {
  constructor(
    @InjectPinoLogger(OrdersService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly inventoryClientService: InventoryClientService,
    private readonly realtimeClientService: RealtimeClientService,
  ) {}

  async createOrder(dto: CreateOrderDto) {
    // 1. Resolve authoritative prices from inventory-service — never trust
    // client-submitted prices for the actual charge. The client's prices are
    // kept only as a mismatch signal (see below).
    const resolvedItems = await Promise.all(
      dto.items.map(async (item) => {
        const variantId = item.variantId ?? item.productId;
        const variant = await this.inventoryClientService.getVariant(variantId);
        const serverPrice =
          dto.orderType === 'WHOLESALE'
            ? Number(variant.wholesalePrice)
            : Number(variant.retailPrice);

        if (Math.abs(serverPrice - item.selectedPrice) > 0.01) {
          this.logger.warn(
            {
              event: 'order.price_mismatch',
              variantId,
              orderType: dto.orderType,
              clientPrice: item.selectedPrice,
              serverPrice,
            },
            'Client-submitted price differs from inventory-service price — using server price',
          );
        }

        return {
          ...item,
          variantId,
          wholesalePrice: Number(variant.wholesalePrice),
          retailPrice: Number(variant.retailPrice),
          selectedPrice: serverPrice,
        };
      }),
    );

    // 2. Calculate subtotal from resolved (server-truth) prices, in integer
    // cents so the sum is exact.
    const subtotalInCents = subtotalCents(resolvedItems);
    const subtotal = centsToDecimal(subtotalInCents);

    // 3. Re-validate the wholesale pairing rule server-side. The employee
    // app already checks this client-side, but that check fails open on
    // error — this is the real enforcement point, and it fails closed.
    if (dto.orderType === 'WHOLESALE') {
      const basketsByProduct = new Map<
        string,
        { variantId: string; quantity: number }[]
      >();
      for (const item of resolvedItems) {
        const basket = basketsByProduct.get(item.productId) ?? [];
        basket.push({ variantId: item.variantId, quantity: item.quantity });
        basketsByProduct.set(item.productId, basket);
      }

      for (const [productId, basket] of basketsByProduct) {
        const result = await this.inventoryClientService.validatePairing(
          productId,
          dto.branchId,
          basket,
        );
        if (!result.valid) {
          throw new BadRequestException(
            `Pairing rule violation: ${result.errors.join('; ')}`,
          );
        }
      }
    }

    // 4. Check stock availability for every item up front, in one pass — this
    // is what lets a rejection tell the employee exactly which size(s) are
    // short and by how much, instead of failing on the first insufficient
    // item and leaving the rest unknown until they resubmit.
    const shortfalls = await this.inventoryClientService.checkAvailability(
      dto.branchId,
      resolvedItems.map((item) => ({ variantId: item.variantId, quantity: item.quantity })),
    );
    if (shortfalls.length > 0) {
      const byVariant = new Map(resolvedItems.map((item) => [item.variantId, item]));
      const messages = shortfalls.map((s) => {
        const item = byVariant.get(s.variantId);
        const label = item
          ? `${item.productName}${item.size ? ` size ${item.size}` : ''}`
          : `Variant ${s.variantId}`;
        if (s.available <= 0) {
          return `${label}: out of stock — remove this size or check with the warehouse for restock.`;
        }
        return (
          `${label}: only ${s.available} pair${s.available === 1 ? '' : 's'} available, ` +
          `you requested ${s.requested} — reduce the quantity to ${s.available} or fewer, ` +
          `or remove this size.`
        );
      });
      throw new BadRequestException(messages);
    }

    // 5. Reserve inventory for each item — rollback on partial failure.
    const reservationIds: string[] = [];
    try {
      for (const item of resolvedItems) {
        const reservation = await this.inventoryClientService.reserveInventory({
          branchId: dto.branchId,
          // ReservationsService now expects variantId (not productId).
          variantId: item.variantId,
          quantity: item.quantity,
          referenceId: `pending:${dto.branchId}:${Date.now()}`,
          createdBy: dto.employeeId,
          // A pending order sits in the admin review queue until someone
          // acts on it — that can be hours or days, not minutes. This used
          // to be 15 minutes, which meant the stock hold silently expired
          // (via the cron in reservations.service.ts) before most orders
          // ever got reviewed, making every Approve/Reject/Hold fail with
          // "Reservation not active". 30 days comfortably covers normal
          // review turnaround; completeReservation/releaseReservation are
          // also now resilient to a hold that expired anyway.
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        });
        reservationIds.push(reservation.id);
      }
    } catch (err) {
      if (reservationIds.length > 0) {
        this.logger.warn(
          {
            event: 'order.reservation.partial_rollback',
            branchId: dto.branchId,
            reservedCount: reservationIds.length,
          },
          'Partial reservation failure — releasing already-reserved stock',
        );
        await Promise.allSettled(
          reservationIds.map((id) =>
            this.inventoryClientService.releaseReservation(id),
          ),
        );
      }
      throw err;
    }

    // 6. Create order in DB
    let order: any;
    try {
      order = await this.prisma.order.create({
        data: {
          branchId: dto.branchId,
          employeeId: dto.employeeId,
          orderType: dto.orderType,
          subtotal,
          total: subtotal,
          status: OrderStatus.PENDING,
          reservationReference: JSON.stringify(reservationIds),
          notes: dto.notes,
          items: {
            create: resolvedItems.map((item) => ({
              productId: item.productId,
              variantId:  item.variantId  ?? null,
              variantSku: item.variantSku ?? null,
              size:       item.size       ?? null,
              productSku: item.productSku ?? item.variantSku ?? '',
              productName: item.productName,
              quantity: item.quantity,
              wholesalePrice: item.wholesalePrice,
              retailPrice: item.retailPrice ?? null,
              selectedPrice: item.selectedPrice,
              total: centsToDecimal(lineTotalCents(item)),
            })),
          },
        },
        include: { items: true },
      });
    } catch (err) {
      this.logger.error(
        {
          event: 'order.create.db_failure_rollback',
          branchId: dto.branchId,
          reservationIds,
        },
        'Order DB creation failed — releasing all reservations',
      );
      await Promise.allSettled(
        reservationIds.map((id) =>
          this.inventoryClientService.releaseReservation(id),
        ),
      );
      throw err;
    }

    this.logger.info({
      event: 'order.created',
      orderId: order.id,
      branchId: dto.branchId,
      employeeId: dto.employeeId,
      total: subtotal,
      itemCount: dto.items.length,
    });

    // 7. Emit realtime event — fire-and-forget
    this.realtimeClientService
      .emitOrderCreated(dto.branchId, order)
      .catch((e) =>
        this.logger.warn(
          { event: 'order.realtime.emit_failed', orderId: order.id, error: e?.message },
          'Failed to emit order.created to realtime service',
        ),
      );

    return order;
  }

  async getOrders(params: {
    branchId?: string;
    employeeId?: string;
    status?: OrderStatus;
    since?: string;
    limit?: number;
    offset?: number;
  }) {
    const { branchId, employeeId, status, since, limit = 50, offset = 0 } = params;

    const where = {
      ...(branchId ? { branchId } : {}),
      ...(employeeId ? { employeeId } : {}),
      ...(status ? { status } : {}),
      ...(since ? { createdAt: { gte: new Date(since) } } : {}),
    };

    const [orders, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        include: { items: true },
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      this.prisma.order.count({ where }),
    ]);

    return { orders, total };
  }
}
