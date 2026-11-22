import {
    Body,
    Controller,
    Post,
} from '@nestjs/common';

import { CreateMovementDto } from '../dto/create-movement.dto';
import { RestockForBranchDto } from '../dto/restock-for-branch.dto';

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

  // Internal: resolve the branch SHELF location and record a RETURN movement.
  // Used by order-service for exchanges — the caller passes branchId, never a
  // locationId, and identity comes from the calling service, not the internet.
  @Post('restock')
  async restockForBranch(
    @Body() dto: RestockForBranchDto,
  ) {
    return this.movementsService.restockForBranch(dto);
  }
}
