import {
  Body,
  Controller,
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
    @Body() dto: { name?: string; description?: string },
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
}
