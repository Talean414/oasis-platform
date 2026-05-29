import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { CreatePackagingUnitDto } from '../dto/create-packaging-unit.dto';
import { PackagingService } from '../services/packaging.service';

@Controller('packaging')
export class PackagingController {
  constructor(private readonly packagingService: PackagingService) {}

  @Post()
  async createPackagingUnit(@Body() dto: CreatePackagingUnitDto) {
    return this.packagingService.createPackagingUnit(dto);
  }

  @Get(':productId')
  async getProductPackaging(
    @Param('productId') productId: string,
    @Query('sizeGroupId') sizeGroupId?: string,
  ) {
    return this.packagingService.getProductPackaging(productId, sizeGroupId);
  }

  @Delete('unit/:unitId')
  async deletePackagingUnit(@Param('unitId') unitId: string) {
    return this.packagingService.deletePackagingUnit(unitId);
  }
}
