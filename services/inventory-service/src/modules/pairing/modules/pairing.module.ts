import { Module } from '@nestjs/common';
import { PrismaModule } from '../../../prisma/prisma.module';
import { InventoryFeatureFlagsModule } from '../../../features/features.module';
import { PairingController } from '../controllers/pairing.controller';
import { PairingService } from '../services/pairing.service';

@Module({
  imports: [PrismaModule, InventoryFeatureFlagsModule],
  controllers: [PairingController],
  providers: [PairingService],
  exports: [PairingService], // exported so MovementsService can inject it
})
export class PairingModule {}
