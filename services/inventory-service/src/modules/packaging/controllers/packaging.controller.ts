import {
    Body,
    Controller,
    Get,
    Param,
    Post,
} from '@nestjs/common';

import { CreatePackagingUnitDto } from '../dto/create-packaging-unit.dto';

import { PackagingService } from '../services/packaging.service';

@Controller('packaging')
export class PackagingController {
  constructor(
    private readonly packagingService:
      PackagingService,
  ) {}

  @Post()
  async createPackagingUnit(
    @Body() dto: CreatePackagingUnitDto,
  ) {
    return this.packagingService.createPackagingUnit(
      dto,
    );
  }

  @Get(':productId')
  async getProductPackaging(
    @Param('productId') productId: string,
  ) {
    return this.packagingService.getProductPackaging(
      productId,
    );
  }
}
