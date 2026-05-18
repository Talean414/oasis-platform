import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

import { CreatePackagingUnitDto } from '../dto/create-packaging-unit.dto';

@Injectable()
export class PackagingService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async createPackagingUnit(
    dto: CreatePackagingUnitDto,
  ) {
    return this.prisma.productPackagingUnit.create({
      data: {
        productId: dto.productId,

        unitType: dto.unitType,

        unitName: dto.unitName,

        quantityPerUnit:
          dto.quantityPerUnit,
      },
    });
  }

  async getProductPackaging(
    productId: string,
  ) {
    return this.prisma.productPackagingUnit.findMany({
      where: {
        productId,
      },

      orderBy: {
        quantityPerUnit: 'desc',
      },
    });
  }
}
