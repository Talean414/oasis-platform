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
