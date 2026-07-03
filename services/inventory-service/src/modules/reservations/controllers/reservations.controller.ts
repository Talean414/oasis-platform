import {
    Body,
    Controller,
    Param,
    Patch,
    Post,
} from '@nestjs/common';

import { CreateReservationDto } from '../dto/create-reservation.dto';

import { ReservationsService } from '../services/reservations.service';

@Controller('reservations')
export class ReservationsController {
  constructor(
    private readonly reservationsService:
      ReservationsService,
  ) {}

  @Post()
  async reserveInventory(
    @Body() dto: CreateReservationDto,
  ) {
    return this.reservationsService.reserveInventory(
      dto,
    );
  }

  // Read-only pre-check across every item in an order at once, so the caller
  // can report every stock shortfall in a single response instead of only
  // learning about the second problem after fixing and resubmitting the first.
  @Post('check-availability')
  async checkAvailability(
    @Body() dto: { branchId: string; items: { variantId: string; quantity: number }[] },
  ) {
    return this.reservationsService.checkAvailability(dto.branchId, dto.items);
  }

  @Patch(':id/release')
  async releaseReservation(
    @Param('id') id: string,
  ) {
    return this.reservationsService.releaseReservation(
      id,
    );
  }

  @Patch(':id/complete')
  async completeReservation(
    @Param('id') id: string,
  ) {
    return this.reservationsService.completeReservation(
      id,
    );
  }
}
