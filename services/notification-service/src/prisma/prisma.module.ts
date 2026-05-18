import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// ConfigModule.forRoot removed from here — it belongs in AppModule.
// PrismaModule just provides and exports PrismaService.
// ConfigService is available because AppModule loads ConfigModule globally.
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
