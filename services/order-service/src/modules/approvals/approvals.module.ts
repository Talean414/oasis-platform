import { Module } from '@nestjs/common';

import { ClientsModule } from '../../common/clients/client.module';
import { ApprovalsController } from './controllers/approvals.controller';
import { ApprovalsService } from './services/approvals.service';


@Module({
  imports: [ClientsModule],

  providers: [
    ApprovalsService,
  ],

  exports: [
    ApprovalsService,
  ],

  controllers: [
    ApprovalsController,
  ],
})
export class ApprovalsModule {}
