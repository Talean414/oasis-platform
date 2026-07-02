import {
    Body,
    Controller,
    Get,
    Param,
    Post,
    UseGuards,
} from '@nestjs/common';

import { InternalApiKeyGuard } from '../../../common/internal-api-key.guard';
import { CreateAssignmentDto } from '../dto/create-assignment.dto';

import { AssignmentsService } from '../services/assignments.service';

import { TransferAssignmentDto } from '../dto/transfer-assignment.dto';

@Controller('assignments')
@UseGuards(InternalApiKeyGuard)
export class AssignmentsController {
  constructor(
    private readonly assignmentsService: AssignmentsService,
  ) {}

  @Post()
  async createAssignment(
    @Body() dto: CreateAssignmentDto,
  ) {
    return this.assignmentsService.createAssignment(
      dto,
    );
  }

  @Post('transfer')
async transferEmployee(
  @Body() dto: TransferAssignmentDto,
) {
  return this.assignmentsService.transferEmployee(
    dto,
  );
}

  @Get('active/:employeeId')
  async getActiveAssignments(
    @Param('employeeId') employeeId: string,
  ) {
    return this.assignmentsService.getActiveAssignments(
      employeeId,
    );
  }

  @Get('validate/:authUserId/:branchId')
async validateAssignment(
  @Param('authUserId')
  authUserId: string,

  @Param('branchId')
  branchId: string,
) {
  return this.assignmentsService.validateBranchAccess(
    authUserId,
    branchId,
  );
}
}
