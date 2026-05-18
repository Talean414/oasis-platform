import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InventoryMovementType } from '@oasis/prisma-inventory';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { RealtimeClientService } from '../../../common/clients/realtime-client.service';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class GlobalInventoryService {
  constructor(
    @InjectPinoLogger(GlobalInventoryService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly realtimeClientService: RealtimeClientService,
  ) {}

  async findByProductId(productId: string) {
    return this.prisma.globalInventory.findUnique({ where: { productId } });
  }

  async createGlobalInventory(productId: string) {
    return this.prisma.globalInventory.create({ data: { productId } });
  }

  async listGlobalInventory(params?: { limit?: number; offset?: number }) {
    const { limit = 100, offset = 0 } = params ?? {};

    const [items, total] = await Promise.all([
      this.prisma.globalInventory.findMany({
        include: { product: true },
        orderBy: { product: { name: 'asc' } },
        take: limit,
        skip: offset,
      }),
      this.prisma.globalInventory.count(),
    ]);

    return { items, total };
  }

  async addGlobalStock(params: {
    productId: string;
    quantity: number;
    performedBy: string;
    reason?: string;
  }) {
    const inventory = await this.findByProductId(params.productId);

    // NotFoundException, not BadRequestException — resource doesn't exist
    if (!inventory) {
      throw new NotFoundException(
        `Global inventory not found for product ${params.productId}`,
      );
    }

    const updated = await this.prisma.globalInventory.update({
      where: { id: inventory.id },
      data: { totalAvailable: { increment: params.quantity } },
      include: { product: true },
    });

    this.logger.info({
      event: 'global-inventory.stock.added',
      productId: params.productId,
      quantity: params.quantity,
      performedBy: params.performedBy,
      newTotal: updated.totalAvailable,
    });

    // Fire-and-forget — realtime failure must not fail the stock operation
    this.realtimeClientService
      .emitInventoryUpdated({
        type: 'GLOBAL_STOCK_ADDED',
        productId: params.productId,
        productName: updated.product.name,
        quantity: params.quantity,
        totalAvailable: updated.totalAvailable,
        performedBy: params.performedBy,
      })
      .catch((e) =>
        this.logger.warn(
          { event: 'realtime.emit_failed', error: e?.message },
          'Failed to emit inventory update to realtime service',
        ),
      );

    return updated;
  }

  async deductGlobalStock(params: { productId: string; quantity: number }) {
    const inventory = await this.findByProductId(params.productId);

    if (!inventory) {
      throw new NotFoundException(
        `Global inventory not found for product ${params.productId}`,
      );
    }

    const available = inventory.totalAvailable - inventory.totalReserved;

    if (available < params.quantity) {
      throw new Error(
        `Insufficient global stock. Available: ${available}, requested: ${params.quantity}`,
      );
    }

    return this.prisma.globalInventory.update({
      where: { id: inventory.id },
      data: { totalAvailable: { decrement: params.quantity } },
    });
  }

  // Called internally by MovementsService inside a transaction.
  // This version does NOT open its own transaction — the caller owns it.
  async updateGlobalInventory(
    productId: string,
    movementType: InventoryMovementType,
    quantity: number,
  ) {
    let inventory = await this.findByProductId(productId);

    if (!inventory) {
      inventory = await this.createGlobalInventory(productId);
    }

    let totalAvailable = inventory.totalAvailable;
    let totalDamaged = inventory.totalDamaged;

    switch (movementType) {
      case InventoryMovementType.PURCHASE:
      case InventoryMovementType.RETURN:
        totalAvailable += quantity;
        break;
      case InventoryMovementType.SALE:
        totalAvailable -= quantity;
        break;
      case InventoryMovementType.DAMAGE:
        totalAvailable -= quantity;
        totalDamaged += quantity;
        break;
      case InventoryMovementType.ADJUSTMENT:
        totalAvailable = quantity;
        break;
      // TRANSFER_IN / TRANSFER_OUT: no global total change
    }

    return this.prisma.globalInventory.update({
      where: { id: inventory.id },
      data: { totalAvailable, totalDamaged },
    });
  }
}
