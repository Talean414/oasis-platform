import { Body, Controller, Post } from '@nestjs/common';
import { CreateTransferDto } from '../dto/create-transfer.dto';
import { CreatePackagedTransferDto } from '../dto/create-packaged-transfer.dto';
import { TransfersService } from '../services/transfers.service';

@Controller('transfers')
export class TransfersController {
  constructor(private readonly transfersService: TransfersService) {}

  // Transfer loose pairs shelf-to-shelf
  @Post()
  async transferInventory(@Body() dto: CreateTransferDto) {
    return this.transfersService.transferInventory(dto);
  }

  // Transfer packaged units warehouse → branch back store
  @Post('packaged')
  async transferPackagedUnits(@Body() dto: CreatePackagedTransferDto) {
    return this.transfersService.transferPackagedUnits(dto);
  }
}
