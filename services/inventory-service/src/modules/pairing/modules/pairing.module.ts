import { Module } from '@nestjs/common';
import { PrismaModule } from '../../../prisma/prisma.module';
import { PairingController } from '../controllers/pairing.controller';
import { PairingService } from '../services/pairing.service';

@Module({
  imports: [PrismaModule],
  controllers: [PairingController],
  providers: [PairingService],
  exports: [PairingService], // exported so MovementsService can inject it
})
export class PairingModule {}
