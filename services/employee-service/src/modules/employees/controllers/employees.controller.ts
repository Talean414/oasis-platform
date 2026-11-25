import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { InternalApiKeyGuard } from '../../../common/internal-api-key.guard';
import { CreateEmployeeDto } from '../dto/create-employee.dto';
import { EmployeesService } from '../services/employees.service';

@Controller('employees')
@UseGuards(InternalApiKeyGuard)
export class EmployeesController {
  constructor(
    private readonly employeesService: EmployeesService,
  ) {}

  // 1. New endpoint for Gateway to lookup employee by authUserId
  @Get('auth/:authUserId')
  async getEmployeeByAuthUserId(@Param('authUserId') authUserId: string) {
    return this.employeesService.findEmployeeByAuthUserId(authUserId);
  }

  // List employees, optionally scoped to a branch (via their active
  // assignment). Role scoping (BRANCH_ADMIN forced to own branch) happens
  // at the gateway, not here — this internal service trusts its caller.
  @Get()
  async listEmployees(@Query('branchId') branchId?: string) {
    return this.employeesService.listEmployees({ branchId });
  }

  @Post()
  async createEmployee(
    @Body() dto: CreateEmployeeDto,
  ) {
    return this.employeesService.createEmployee(
      dto,
    );
  }

  @Get(':id')
  async getEmployee(
    @Param('id') id: string,
  ) {
    return this.employeesService.findEmployeeById(
      id,
    );
  }

  // Lifecycle — suspend / reactivate / terminate. Internal-only: the gateway
  // enforces admin roles, branch scoping and revokes auth sessions afterwards.
  @Patch(':id/status')
  async setEmployeeStatus(
    @Param('id') id: string,
    @Body() body: { status?: string; reason?: string },
  ) {
    return this.employeesService.setEmployeeStatus(id, body?.status ?? '', body?.reason);
  }

  // Edit role on the primary active assignment. The gateway revokes sessions
  // afterwards because the role travels inside the JWT.
  @Patch(':id/role')
  async setPrimaryRole(
    @Param('id') id: string,
    @Body() body: { role?: string; reason?: string },
  ) {
    return this.employeesService.setPrimaryRole(id, body?.role ?? '', body?.reason);
  }
}
