import {
  Body,
  Controller,
  Get,
  Param,
  Post,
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
}
