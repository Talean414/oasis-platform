import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ProductStatus } from '@oasis/prisma-inventory';
import { CreateProductDto } from '../dto/create-product.dto';
import { ProductsService } from '../services/products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // ─── Products ─────────────────────────────────────────────────────────────

  @Post()
  async createProduct(@Body() dto: CreateProductDto) {
    return this.productsService.createProduct(dto);
  }

  @Get()
  async listProducts(
    @Query('status') status?: ProductStatus,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    return this.productsService.listProducts({
      status,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    });
  }

  @Get('search')
  async searchProducts(@Query('query') query: string) {
    return this.productsService.searchProducts(query);
  }

  @Get(':id')
  async getProduct(@Param('id') id: string) {
    return this.productsService.findById(id);
  }

  @Patch(':id')
  async updateProduct(
    @Param('id') id: string,
    @Body()
    dto: {
      name?: string;
      description?: string;
      sizeRunMin?: number;
      sizeRunMax?: number;
      pairingRuleApplies?: boolean;
      pairingLeniencyEnabled?: boolean;
      artNumber?: string | null;
      design?: string | null;
      colours?: string | null;
      images?: string | null;
    },
  ) {
    return this.productsService.updateProduct(id, dto);
  }

  @Patch(':id/discontinue')
  async discontinueProduct(@Param('id') id: string) {
    return this.productsService.discontinueProduct(id);
  }

  @Patch(':id/reactivate')
  async reactivateProduct(@Param('id') id: string) {
    return this.productsService.reactivateProduct(id);
  }

  // ─── Size groups ──────────────────────────────────────────────────────────

  @Post(':id/size-groups')
  async createSizeGroup(
    @Param('id') productId: string,
    @Body()
    dto: {
      name: string;
      sizeRunMin: number;
      sizeRunMax: number;
      wholesalePrice: number;
      retailPrice: number;
      pairingRuleApplies?: boolean;
      pairingLeniencyEnabled?: boolean;
      leniencyScope?: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
    },
  ) {
    return this.productsService.createSizeGroup(productId, dto);
  }

  @Get(':id/size-groups')
  async listSizeGroups(@Param('id') productId: string) {
    return this.productsService.listSizeGroups(productId);
  }

  @Patch('size-groups/:groupId')
  async updateSizeGroup(
    @Param('groupId') groupId: string,
    @Body()
    dto: {
      pairingRuleApplies?: boolean;
      pairingLeniencyEnabled?: boolean;
      leniencyScope?: 'PER_MIRROR_PAIR' | 'WHOLE_RUN';
    },
  ) {
    return this.productsService.updateSizeGroup(groupId, dto);
  }

  @Delete('size-groups/:groupId')
  async deleteSizeGroup(@Param('groupId') groupId: string) {
    return this.productsService.deleteSizeGroup(groupId);
  }

  @Get('variants/:variantId')
  async getVariant(@Param('variantId') variantId: string) {
    return this.productsService.findVariantById(variantId);
  }

  @Patch('variants/:variantId/price')
  async updateVariantPrice(
    @Param('variantId') variantId: string,
    @Body() dto: { wholesalePrice?: number; retailPrice?: number },
  ) {
    return this.productsService.updateVariantPrice(variantId, dto);
  }
}
