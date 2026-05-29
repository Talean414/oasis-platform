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
        sizeGroupId: dto.sizeGroupId ?? null,
        unitType: dto.unitType,
        name: dto.name,
        containsUnitId: dto.containsUnitId ?? null,
        countOfChild: dto.countOfChild,
      },
      include: { containsUnit: true, sizeGroup: true },
    });
  }

  // ─── Query ────────────────────────────────────────────────────────────────

  async getProductPackaging(productId: string, sizeGroupId?: string) {
    return this.prisma.packagingUnit.findMany({
      where: {
        productId,
        ...(sizeGroupId ? { sizeGroupId } : {}),
      },
      include: {
        containsUnit: true,
        childUnits: true,
        sizeGroup: { select: { id: true, name: true } },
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

  // ─── Delete ───────────────────────────────────────────────────────────────

  async deletePackagingUnit(unitId: string) {
    const unit = await this.prisma.packagingUnit.findUnique({
      where: { id: unitId },
      include: { childUnits: true },
    });
    if (!unit) throw new NotFoundException(`Packaging unit ${unitId} not found`);
    if (unit.childUnits.length > 0) {
      throw new Error(
        `Cannot delete packaging unit with children. Delete children first.`,
      );
    }
    return this.prisma.packagingUnit.delete({ where: { id: unitId } });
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

  // Resolves pairs per size for a size group given a unit count.
  // e.g. 2 sacks of TN 370 (36-41) with sack=5dozens, dozen=12pairs
  //   → each size gets 2 × 5 × 12/6sizes = 20 pairs
  // NOTE: assumes equal distribution across all sizes in the group.
  async resolveToPairsPerSize(
    unitId: string,
    unitCount: number,
    sizeGroupId: string,
  ): Promise<Map<string, number>> {
    const sizeGroup = await this.prisma.productSizeGroup.findUnique({
      where: { id: sizeGroupId },
      include: { variants: { select: { id: true, size: true } } },
    });
    if (!sizeGroup) throw new NotFoundException(`Size group ${sizeGroupId} not found`);

    const totalPairsPerUnit = await this.resolveToPairs(unitId);
    const totalPairs = totalPairsPerUnit * unitCount;
    const sizeCount = sizeGroup.variants.length;
    const pairsPerSize = Math.floor(totalPairs / sizeCount);
    const remainder = totalPairs % sizeCount;

    // Distribute remainder to first N sizes
    const result = new Map<string, number>();
    sizeGroup.variants.forEach((v, i) => {
      result.set(v.id, pairsPerSize + (i < remainder ? 1 : 0));
    });
    return result;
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
