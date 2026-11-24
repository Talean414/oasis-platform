import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { MovementType } from '@oasis/prisma-inventory';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { runSerializable } from '../../../common/serializable-transaction.util';
import { PrismaService } from '../../../prisma/prisma.service';
import { InventoryService } from '../../inventory/services/inventory.service';
import { CreateMovementDto } from '../dto/create-movement.dto';
import { RestockForBranchDto } from '../dto/restock-for-branch.dto';

// Movement types that operate on SHELF stock (loose pairs).
const SHELF_MOVEMENT_TYPES = new Set<MovementType>([
  MovementType.CRACK_OPEN,
  MovementType.SALE_RETAIL,
  MovementType.SALE_WHOLESALE,
  MovementType.SALE_WHOLESALE_SOLO,
  MovementType.RETURN,
  MovementType.ADJUSTMENT,
  MovementType.DAMAGE,
  MovementType.TRANSFER_IN,
  MovementType.TRANSFER_OUT,
]);

// Movement types that increase shelf pair count.
const SHELF_ADDITIVE = new Set<MovementType>([
  MovementType.CRACK_OPEN,
  MovementType.RETURN,
  MovementType.TRANSFER_IN,
]);

// Movement types that decrease shelf pair count.
const SHELF_DEDUCTIVE = new Set<MovementType>([
  MovementType.SALE_RETAIL,
  MovementType.SALE_WHOLESALE,
  MovementType.SALE_WHOLESALE_SOLO,
  MovementType.DAMAGE,
  MovementType.TRANSFER_OUT,
]);

@Injectable()
export class MovementsService {
  constructor(
    @InjectPinoLogger(MovementsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
    private readonly inventoryService: InventoryService,
  ) {}

  // ─── Public entry point ───────────────────────────────────────────────────

  async createMovement(dto: CreateMovementDto) {
    // TRANSFER_IN / TRANSFER_OUT between branches must come through
    // TransfersService so both sides of the transfer are recorded atomically.
    if (
      dto.type === MovementType.TRANSFER_IN ||
      dto.type === MovementType.TRANSFER_OUT
    ) {
      throw new BadRequestException(
        'Transfer movements must be created through TransfersService',
      );
    }
    return this.createMovementInternal(dto);
  }

  // Called by TransfersService — bypasses the transfer guard.
  async createSystemMovement(dto: CreateMovementDto) {
    return this.createMovementInternal(dto);
  }

  // Internal branch-scoped restock, used by the exchange flow in
  // order-service. Resolves the branch's SHELF StockLocation server-side and
  // validates the variant exists, so a returned pair can never be restocked
  // into the wrong location — and a typo can never conjure stock for a
  // variant that does not exist.
  async restockForBranch(dto: RestockForBranchDto) {
    const location = await this.prisma.stockLocation.findUnique({
      where: { branchId_type: { branchId: dto.branchId, type: 'SHELF' } },
    });
    if (!location) {
      throw new NotFoundException(
        `Stock location not found: branch=${dto.branchId} type=SHELF`,
      );
    }

    const variant = await this.prisma.productVariant.findUnique({
      where: { id: dto.variantId },
    });
    if (!variant) {
      throw new NotFoundException(`Variant ${dto.variantId} not found`);
    }

    return this.createMovementInternal({
      locationId: location.id,
      variantId: dto.variantId,
      type: MovementType.RETURN,
      quantity: dto.quantity,
      performedBy: dto.performedBy,
      reason: dto.reason,
      referenceId: dto.referenceId,
    });
  }

  // ─── Core movement logic ──────────────────────────────────────────────────

  private async createMovementInternal(dto: CreateMovementDto) {
    // Verify the location exists.
    const location = await this.prisma.stockLocation.findUnique({
      where: { id: dto.locationId },
    });
    if (!location) {
      throw new NotFoundException(`Stock location ${dto.locationId} not found`);
    }

    if (SHELF_MOVEMENT_TYPES.has(dto.type)) {
      return this.processShelfMovement(dto, location.branchId);
    }

    // PURCHASE and WAREHOUSE_TO_BRANCH operate on packaged stock —
    // handled directly without a shelf stock row.
    return this.processPackagedMovement(dto);
  }

  // ─── Shelf movement (loose pairs) ────────────────────────────────────────

  private async processShelfMovement(
    dto: CreateMovementDto,
    branchId: string,
  ) {
    // Get or create the shelf stock row for this variant at this location.
    // The actual pairCount is re-read fresh inside the transaction below —
    // this call only guarantees the row exists and gives us its id.
    const initialStockRow = await this.inventoryService.getOrCreateShelfStock(
      branchId,
      dto.variantId,
    );

    const movement = await runSerializable(this.prisma, async (tx) => {
      // Re-read inside the transaction so the availability check and the
      // write use the same snapshot — Postgres aborts one side of any
      // conflicting concurrent movement instead of allowing a lost update.
      const stockRow = await tx.shelfStock.findUniqueOrThrow({
        where: { id: initialStockRow.id },
      });

      let updatedPairCount = stockRow.pairCount;

      if (SHELF_ADDITIVE.has(dto.type)) {
        updatedPairCount += dto.quantity;
      } else if (SHELF_DEDUCTIVE.has(dto.type)) {
        // For deductive movements, check available (not reserved) pairs.
        const available = stockRow.pairCount - stockRow.reservedPairs;

        // TRANSFER_OUT: only free stock can leave.
        if (dto.type === MovementType.TRANSFER_OUT && available < dto.quantity) {
          throw new BadRequestException(
            `Insufficient free stock for transfer. Available: ${available}, requested: ${dto.quantity}`,
          );
        }

        // All other deductive types: check total pair count.
        if (stockRow.pairCount < dto.quantity) {
          throw new BadRequestException(
            `Insufficient shelf stock. Current: ${stockRow.pairCount}, requested: ${dto.quantity}`,
          );
        }

        updatedPairCount -= dto.quantity;
      } else if (dto.type === MovementType.ADJUSTMENT) {
        // ADJUSTMENT sets an absolute pair count, not a delta.
        updatedPairCount = dto.quantity;
      }

      // Record the movement.
      const created = await tx.inventoryMovement.create({
        data: {
          variantId: dto.variantId,
          locationId: dto.locationId,
          type: dto.type,
          quantity: dto.quantity,
          packagingUnitId: dto.packagingUnitId ?? null,
          packagingQty: dto.packagingQty ?? null,
          reason: dto.reason,
          performedBy: dto.performedBy,
          referenceId: dto.referenceId,
        },
      });

      // Update the shelf stock pair count.
      await tx.shelfStock.update({
        where: { id: stockRow.id },
        data: { pairCount: updatedPairCount },
      });

      return { created, updatedPairCount };
    });

    this.logger.info({
      event: 'inventory.movement.created',
      movementId: movement.created.id,
      type: dto.type,
      locationId: dto.locationId,
      variantId: dto.variantId,
      quantity: dto.quantity,
      newPairCount: movement.updatedPairCount,
    });

    return movement.created;
  }

  // ─── Packaged movement (whole units at warehouse / back store) ────────────

  private async processPackagedMovement(dto: CreateMovementDto) {
    if (!dto.packagingUnitId) {
      throw new BadRequestException(
        `packagingUnitId is required for movement type ${dto.type}`,
      );
    }

    const initialStockRow = await this.inventoryService.getOrCreatePackagedStock(
      dto.locationId,
      dto.variantId,
      dto.packagingUnitId,
    );

    const movement = await runSerializable(this.prisma, async (tx) => {
      // Re-read inside the transaction — see processShelfMovement for why.
      const stockRow = await tx.packagedStock.findUniqueOrThrow({
        where: { id: initialStockRow.id },
      });

      let updatedUnitCount = stockRow.unitCount;

      switch (dto.type) {
        case MovementType.PURCHASE:
          // Stock arriving at warehouse — quantity is whole units.
          updatedUnitCount += dto.quantity;
          break;

        case MovementType.WAREHOUSE_TO_BRANCH:
          // Stock leaving warehouse to a branch back store.
          if (stockRow.unitCount < dto.quantity) {
            throw new BadRequestException(
              `Insufficient packaged stock. Units available: ${stockRow.unitCount}, requested: ${dto.quantity}`,
            );
          }
          updatedUnitCount -= dto.quantity;
          break;

        case MovementType.BRANCH_TO_BRANCH:
          if (stockRow.unitCount < dto.quantity) {
            throw new BadRequestException(
              `Insufficient packaged stock for inter-branch transfer. Available: ${stockRow.unitCount}, requested: ${dto.quantity}`,
            );
          }
          updatedUnitCount -= dto.quantity;
          break;
      }

      const created = await tx.inventoryMovement.create({
        data: {
          variantId: dto.variantId,
          locationId: dto.locationId,
          type: dto.type,
          quantity: dto.quantity,
          packagingUnitId: dto.packagingUnitId,
          packagingQty: dto.packagingQty ?? dto.quantity,
          reason: dto.reason,
          performedBy: dto.performedBy,
          referenceId: dto.referenceId,
        },
      });

      await tx.packagedStock.update({
        where: { id: stockRow.id },
        data: { unitCount: updatedUnitCount },
      });

      return { created, updatedUnitCount };
    });

    this.logger.info({
      event: 'inventory.packaged_movement.created',
      movementId: movement.created.id,
      type: dto.type,
      locationId: dto.locationId,
      variantId: dto.variantId,
      units: dto.quantity,
      newUnitCount: movement.updatedUnitCount,
    });

    return movement.created;
  }

  // ─── List movements ───────────────────────────────────────────────────────

  async listMovements(params: {
    locationId?: string;
    variantId?: string;
    type?: MovementType;
    limit?: number;
    offset?: number;
  }) {
    const { locationId, variantId, type, limit = 50, offset = 0 } = params;

    const where = {
      ...(locationId ? { locationId } : {}),
      ...(variantId ? { variantId } : {}),
      ...(type ? { type } : {}),
    };

    const [movements, total] = await Promise.all([
      this.prisma.inventoryMovement.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        take: limit,
        skip: offset,
      }),
      this.prisma.inventoryMovement.count({ where }),
    ]);

    return { movements, total };
  }
}
