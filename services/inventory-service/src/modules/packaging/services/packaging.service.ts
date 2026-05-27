import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreatePackagingUnitDto } from '../dto/create-packaging-unit.dto';

@Injectable()
export class PackagingService {
  constructor(private readonly prisma: PrismaService) {}

  // ─── Create ───────────────────────────────────────────────────────────────

  async createPackagingUnit(dto: CreatePackagingUnitDto) {
    // If containsUnitId is provided, verify it belongs to the same product.
    if (dto.containsUnitId) {
      const parent = await this.prisma.packagingUnit.findUnique({
        where: { id: dto.containsUnitId },
      });
      if (!parent || parent.productId !== dto.productId) {
        throw new NotFoundException(
          `Child packaging unit ${dto.containsUnitId} not found for product ${dto.productId}`,
        );
      }
    }

    return this.prisma.packagingUnit.create({
      data: {
        productId: dto.productId,
        unitType: dto.unitType,
        name: dto.name,
        containsUnitId: dto.containsUnitId ?? null,
        countOfChild: dto.countOfChild,
      },
      include: { containsUnit: true },
    });
  }

  // ─── Query ────────────────────────────────────────────────────────────────

  async getProductPackaging(productId: string) {
    return this.prisma.packagingUnit.findMany({
      where: { productId },
      include: {
        containsUnit: true,   // one level down
        childUnits: true,     // units that contain this one
      },
      orderBy: { countOfChild: 'desc' },
    });
  }

  async getPackagingUnit(id: string) {
    const unit = await this.prisma.packagingUnit.findUnique({
      where: { id },
      include: { containsUnit: true },
    });
    if (!unit) throw new NotFoundException(`Packaging unit ${id} not found`);
    return unit;
  }

  // ─── Pair resolution ──────────────────────────────────────────────────────

  // Resolves a packaging unit to its total pair equivalent by walking the
  // chain down to the leaf node (the node with containsUnitId = null).
  //
  // Examples:
  //   sack (×5 dozens) → dozen (×12 pairs) → 5 × 12 = 60 pairs
  //   box (×24 pairs)  → leaf               → 24 pairs
  async resolveToPairs(unitId: string): Promise<number> {
    const visited = new Set<string>();
    let totalPairs = 1;
    let currentId: string | null = unitId;

    while (currentId !== null) {
      if (visited.has(currentId)) {
        throw new Error(
          `Circular packaging reference detected at unit ${currentId}`,
        );
      }
      visited.add(currentId);

      const unit = await this.prisma.packagingUnit.findUnique({
        where: { id: currentId },
      });
      if (!unit) {
        throw new NotFoundException(`Packaging unit ${currentId} not found`);
      }

      totalPairs *= unit.countOfChild;
      currentId = unit.containsUnitId ?? null;
    }

    return totalPairs;
  }

  // Resolves how many whole units are needed to make a given pair count.
  // Used when calculating how many sacks/boxes to pull from the back store.
  //
  // Returns { wholeUnits, remainderPairs } — e.g. 70 pairs with 60-pair sacks
  // → { wholeUnits: 1, remainderPairs: 10 }
  async pairsToUnits(
    unitId: string,
    pairCount: number,
  ): Promise<{ wholeUnits: number; remainderPairs: number }> {
    const pairsPerUnit = await this.resolveToPairs(unitId);
    const wholeUnits = Math.floor(pairCount / pairsPerUnit);
    const remainderPairs = pairCount % pairsPerUnit;
    return { wholeUnits, remainderPairs };
  }
}
