import { Injectable } from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateEmployeeDto } from '../dto/create-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectPinoLogger(EmployeesService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
  ) {}

  async createEmployee(dto: CreateEmployeeDto) {
    const employee = await this.prisma.employee.create({ data: dto });

    this.logger.info({
      event: 'employee.created',
      employeeId: employee.id,
      authUserId: dto.authUserId,
    });

    return employee;
  }

  async findEmployeeById(id: string) {
    return this.prisma.employee.findUnique({
      where: { id },
      include: { assignments: true },
    });
  }

  async findEmployeeByAuthUserId(authUserId: string) {
    // Include active assignments so the gateway /employees/me response
    // contains branchId and role — previously returned employee only,
    // which meant the frontend couldn't determine the employee's current branch.
    return this.prisma.employee.findUnique({
      where: { authUserId },
      include: {
        assignments: {
          where: { active: true },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
  }

  // Employee itself has no branchId — that lives on BranchAssignment, so
  // filtering "employees at branch X" means filtering by their active
  // assignment's branchId, not a direct column on Employee.
  async listEmployees(params: { branchId?: string }) {
    return this.prisma.employee.findMany({
      where: params.branchId
        ? { assignments: { some: { branchId: params.branchId, active: true } } }
        : {},
      include: {
        assignments: {
          where: { active: true },
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
