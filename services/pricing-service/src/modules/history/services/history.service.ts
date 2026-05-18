import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class HistoryService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async getProductPriceHistory(
    branchId: string,
    productId: string,
  ) {
    return this.prisma.priceHistory.findMany({
      where: {
        branchId,
        productId,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
