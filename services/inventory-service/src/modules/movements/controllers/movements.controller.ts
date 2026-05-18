import {
    Body,
    Controller,
    Post,
} from '@nestjs/common';

import { CreateMovementDto } from '../dto/create-movement.dto';

import { MovementsService } from '../services/movements.service';

@Controller('movements')
export class MovementsController {
  constructor(
    private readonly movementsService: MovementsService,
  ) {}

  @Post()
  async createMovement(
    @Body() dto: CreateMovementDto,
  ) {
    return this.movementsService.createMovement(
      dto,
    );
  }
}
