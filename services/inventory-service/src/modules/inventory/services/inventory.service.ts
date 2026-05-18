import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class InventoryService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Standard Branch Inventory
   * Tracks raw/bulk stock levels
   * for a product at a specific branch.
   */
  async findBranchInventory(
    branchId: string,
    productId: string,
  ) {
    return this.prisma.branchInventory.findUnique({
      where: {
        branchId_productId: {
          branchId,
          productId,
        },
      },

      include: {
        product: true,

        packagedInventory: {
          include: {
            packagingUnit: true,
          },
        },
      },
    });
  }

  async createBranchInventory(
  branchId: string,
  productId: string,
) {
  return this.prisma.branchInventory.create({
    data: {
      branchId,
      productId,
    },

    include: {
      product: true,

      packagedInventory: {
        include: {
          packagingUnit: true,
        },
      },
    },
  });
}

  async updateAvailableQuantity(
    inventoryId: string,
    quantity: number,
  ) {
    return this.prisma.branchInventory.update({
      where: {
        id: inventoryId,
      },

      data: {
        availableQuantity: quantity,
      },

      include: {
        product: true,

        packagedInventory: {
          include: {
            packagingUnit: true,
          },
        },
      },
    });
  }

  /**
   * Packaged Inventory
   * Tracks quantities of specific packaging units
   * (e.g. Boxes, Pallets, Cartons).
   */
  async updatePackagedInventory(
    branchId: string,
    productId: string,
    packagingUnitId: string,
    quantity: number,
  ) {
    /**
     * Parent branch inventory
     * must exist first.
     */
    const branchInventory =
      await this.prisma.branchInventory.findUnique({
        where: {
          branchId_productId: {
            branchId,
            productId,
          },
        },
      });

    if (!branchInventory) {
      throw new Error(
        'Branch inventory not found',
      );
    }

    /**
     * Check existing packaged inventory.
     */
    const existing =
      await this.prisma.branchPackagedInventory.findUnique({
        where: {
          branchId_productId_packagingUnitId: {
            branchId,
            productId,
            packagingUnitId,
          },
        },
      });

    /**
     * Create packaged inventory.
     */
    if (!existing) {
      return this.prisma.branchPackagedInventory.create({
        data: {
          branchId,
          productId,

          packagingUnitId,

          quantity,

          // Required relation
          branchInventoryId:
            branchInventory.id,
        },

        include: {
          packagingUnit: true,

          branchInventory: {
            include: {
              product: true,
            },
          },
        },
      });
    }

    /**
     * Update existing packaged inventory.
     */
    return this.prisma.branchPackagedInventory.update({
      where: {
        id: existing.id,
      },

      data: {
        quantity,
      },

      include: {
        packagingUnit: true,

        branchInventory: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  async getBranchPackagedInventory(
    branchId: string,
    productId: string,
  ) {
    return this.prisma.branchPackagedInventory.findMany({
      where: {
        branchId,
        productId,
      },

      include: {
        packagingUnit: true,

        branchInventory: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  /**
   * Get all inventory for a branch
   * including packaged inventory.
   */
  async getAllBranchInventory(
    branchId: string,
  ) {
    return this.prisma.branchInventory.findMany({
      where: {
        branchId,
      },

      include: {
        product: true,

        packagedInventory: {
          include: {
            packagingUnit: true,
          },
        },
      },
    });
  }
}
