import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { MovementType } from '@oasis/prisma-inventory';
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

  // ─── Internal helpers ─────────────────────────────────────────────────────

  // Returns the WAREHOUSE StockLocation row (there is exactly one).
  private async getWarehouseLocation() {
    const location = await this.prisma.stockLocation.findFirst({
      where: { branchId: 'global', type: 'WAREHOUSE' },
    });
    if (!location) {
      throw new NotFoundException(
        'Warehouse location not found. Run the Phase 1 migration.',
      );
    }
    return location;
  }

  // Returns the warehouse ShelfStock row for a specific variant,
  // creating it with 0 pairs if it does not exist yet.
  private async getOrCreateWarehouseShelfStock(
    locationId: string,
    variantId: string,
  ) {
    const existing = await this.prisma.shelfStock.findUnique({
      where: { locationId_variantId: { locationId, variantId } },
    });
    if (existing) return existing;

    return this.prisma.shelfStock.create({
      data: { locationId, variantId, pairCount: 0, reservedPairs: 0 },
    });
  }

  // ─── List ─────────────────────────────────────────────────────────────────

  // List all warehouse ShelfStock rows grouped by product.
  // Returns one entry per product with its variants and their warehouse counts.
  async listGlobalInventory(params?: { limit?: number; offset?: number }) {
    const { limit = 100, offset = 0 } = params ?? {};
    const warehouse = await this.getWarehouseLocation();

    const [items, total] = await Promise.all([
      this.prisma.shelfStock.findMany({
        where: { locationId: warehouse.id },
        include: {
          variant: {
            include: { product: true },
          },
        },
        orderBy: { variant: { product: { name: 'asc' } } },
        take: limit,
        skip: offset,
      }),
      this.prisma.shelfStock.count({
        where: { locationId: warehouse.id },
      }),
    ]);

    // Group by product for a cleaner response shape.
    const byProduct = new Map<
      string,
      {
        productId: string;
        productName: string;
        variants: {
          variantId: string;
          sku: string;
          size: string;
          pairCount: number;
          reservedPairs: number;
          availablePairs: number;
        }[];
      }
    >();

    for (const item of items) {
      const p = item.variant.product;
      if (!byProduct.has(p.id)) {
        byProduct.set(p.id, {
          productId: p.id,
          productName: p.name,
          variants: [],
        });
      }
      byProduct.get(p.id)!.variants.push({
        variantId: item.variantId,
        sku: item.variant.sku,
        size: item.variant.size,
        pairCount: item.pairCount,
        reservedPairs: item.reservedPairs,
        availablePairs: item.pairCount - item.reservedPairs,
      });
    }

    return { items: Array.from(byProduct.values()), total };
  }

  // ─── Find ─────────────────────────────────────────────────────────────────

  // Find warehouse stock for all variants of a product.
  async findByProductId(productId: string) {
    const warehouse = await this.getWarehouseLocation();

    return this.prisma.shelfStock.findMany({
      where: {
        locationId: warehouse.id,
        variant: { productId },
      },
      include: { variant: true },
    });
  }

  // Find warehouse stock for a specific variant.
  async findByVariantId(variantId: string) {
    const warehouse = await this.getWarehouseLocation();

    return this.prisma.shelfStock.findUnique({
      where: {
        locationId_variantId: {
          locationId: warehouse.id,
          variantId,
        },
      },
      include: { variant: { include: { product: true } } },
    });
  }

  // ─── Add stock ────────────────────────────────────────────────────────────

  // Add pairs to warehouse stock for a specific variant.
  // Used when stock arrives at the warehouse from a supplier.
  async addGlobalStock(params: {
    variantId: string;
    quantity: number;
    performedBy: string;
    reason?: string;
  }) {
    const warehouse = await this.getWarehouseLocation();

    const stockRow = await this.getOrCreateWarehouseShelfStock(
      warehouse.id,
      params.variantId,
    );

    const updated = await this.prisma.shelfStock.update({
      where: { id: stockRow.id },
      data: { pairCount: { increment: params.quantity } },
      include: { variant: { include: { product: true } } },
    });

    // Record the movement
    await this.prisma.inventoryMovement.create({
      data: {
        variantId: params.variantId,
        locationId: warehouse.id,
        type: MovementType.PURCHASE,
        quantity: params.quantity,
        reason: params.reason,
        performedBy: params.performedBy,
      },
    });

    this.logger.info({
      event: 'global-inventory.stock.added',
      variantId: params.variantId,
      sku: updated.variant.sku,
      quantity: params.quantity,
      performedBy: params.performedBy,
      newTotal: updated.pairCount,
    });

    // Fire-and-forget realtime notification
    this.realtimeClientService
      .emitInventoryUpdated({
        type: 'GLOBAL_STOCK_ADDED',
        variantId: params.variantId,
        productId: updated.variant.productId,
        productName: updated.variant.product.name,
        size: updated.variant.size,
        quantity: params.quantity,
        totalAvailable: updated.pairCount - updated.reservedPairs,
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

  // ─── Deduct stock ─────────────────────────────────────────────────────────

  // Deduct pairs from warehouse stock for a specific variant.
  // Called when stock is transferred out to a branch back store.
  async deductGlobalStock(params: {
    variantId: string;
    quantity: number;
    performedBy: string;
    reason?: string;
  }) {
    const warehouse = await this.getWarehouseLocation();

    const stockRow = await this.prisma.shelfStock.findUnique({
      where: {
        locationId_variantId: {
          locationId: warehouse.id,
          variantId: params.variantId,
        },
      },
    });

    if (!stockRow) {
      throw new NotFoundException(
        `No warehouse stock found for variant ${params.variantId}`,
      );
    }

    const available = stockRow.pairCount - stockRow.reservedPairs;
    if (available < params.quantity) {
      throw new BadRequestException(
        `Insufficient warehouse stock. Available: ${available}, requested: ${params.quantity}`,
      );
    }

    const updated = await this.prisma.shelfStock.update({
      where: { id: stockRow.id },
      data: { pairCount: { decrement: params.quantity } },
    });

    await this.prisma.inventoryMovement.create({
      data: {
        variantId: params.variantId,
        locationId: warehouse.id,
        type: MovementType.WAREHOUSE_TO_BRANCH,
        quantity: params.quantity,
        reason: params.reason,
        performedBy: params.performedBy ?? 'system',
      },
    });

    return updated;
  }

  // ─── Internal update (called inside a transaction by MovementsService) ────

  // Applies a movement type to a variant's warehouse shelf stock.
  // The caller owns the transaction — this method does NOT open its own.
  async updateWarehouseStock(
    tx: Omit<PrismaService, '$on' | '$connect' | '$disconnect' | '$use' | '$extends'>,
    variantId: string,
    movementType: MovementType,
    quantity: number,
  ) {
    const warehouse = await tx.stockLocation.findFirst({
      where: { branchId: 'global', type: 'WAREHOUSE' },
    });
    if (!warehouse) throw new NotFoundException('Warehouse location not found');

    let stockRow = await tx.shelfStock.findUnique({
      where: {
        locationId_variantId: {
          locationId: warehouse.id,
          variantId,
        },
      },
    });

    if (!stockRow) {
      stockRow = await tx.shelfStock.create({
        data: { locationId: warehouse.id, variantId, pairCount: 0, reservedPairs: 0 },
      });
    }

    let pairCount = stockRow.pairCount;
    let damagedNote: string | undefined;

    switch (movementType) {
      case MovementType.PURCHASE:
      case MovementType.RETURN:
        pairCount += quantity;
        break;
      case MovementType.SALE_RETAIL:
      case MovementType.SALE_WHOLESALE:
      case MovementType.SALE_WHOLESALE_SOLO:
      case MovementType.WAREHOUSE_TO_BRANCH:
      case MovementType.TRANSFER_OUT:
        pairCount -= quantity;
        break;
      case MovementType.DAMAGE:
        pairCount -= quantity;
        damagedNote = `${quantity} pairs damaged`;
        break;
      case MovementType.ADJUSTMENT:
        // ADJUSTMENT sets an absolute value, not a delta.
        pairCount = quantity;
        break;
      // TRANSFER_IN, BRANCH_TO_BRANCH, CRACK_OPEN: no warehouse total change.
    }

    return tx.shelfStock.update({
      where: { id: stockRow.id },
      data: { pairCount },
    });
  }

  // ─── Low stock check ──────────────────────────────────────────────────────

  async getWarehouseLowStockAlerts() {
    const warehouse = await this.getWarehouseLocation();

    const items = await this.prisma.shelfStock.findMany({
      where: { locationId: warehouse.id },
      include: { variant: { include: { product: true } } },
    });

    return items
      .filter((item) => {
        const available = item.pairCount - item.reservedPairs;
        return available <= item.lowStockThreshold;
      })
      .map((item) => ({
        variantId: item.variantId,
        sku: item.variant.sku,
        size: item.variant.size,
        productId: item.variant.productId,
        productName: item.variant.product.name,
        availablePairs: item.pairCount - item.reservedPairs,
        threshold: item.lowStockThreshold,
        deficit: item.lowStockThreshold - (item.pairCount - item.reservedPairs),
      }));
  }
}
