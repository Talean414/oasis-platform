import {
    Body,
    Controller,
    Post,
} from '@nestjs/common';

import { CreateTransferDto } from '../dto/create-transfer.dto';

import { TransfersService } from '../services/transfers.service';

@Controller('transfers')
export class TransfersController {
  constructor(
    private readonly transfersService:
      TransfersService,
  ) {}

  @Post()
  async transferInventory(
    @Body() dto: CreateTransferDto,
  ) {
    return this.transfersService.transferInventory(
      dto,
    );
  }
}
