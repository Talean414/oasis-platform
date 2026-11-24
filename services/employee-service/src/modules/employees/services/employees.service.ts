import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { EmployeeStatus, BranchRole } from '@oasis/prisma-employee';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateEmployeeDto } from '../dto/create-employee.dto';

const EMPLOYEE_STATUSES = new Set(Object.values(EmployeeStatus));
const ROLES = new Set(Object.values(BranchRole));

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

  // Lifecycle: suspend / reactivate / terminate.
  // SUSPENDED keeps history intact and blocks login (auth-service + refresh
  // gate; the gateway also revokes sessions). TERMINATED additionally closes
  // every active branch assignment, so the record cannot authorize anything.
  async setEmployeeStatus(id: string, status: string, reason?: string) {
    if (!EMPLOYEE_STATUSES.has(status as EmployeeStatus)) {
      throw new BadRequestException(
        `status must be one of ${[...EMPLOYEE_STATUSES].join(', ')}`,
      );
    }
    const employee = await this.prisma.employee.findUnique({ where: { id } });
    if (!employee) throw new NotFoundException('Employee not found');

    const next = status as EmployeeStatus;
    const updated = await this.prisma.$transaction(async (tx) => {
      const emp = await tx.employee.update({
        where: { id },
        data: { status: next },
      });
      if (next === EmployeeStatus.TERMINATED) {
        await tx.branchAssignment.updateMany({
          where: { employeeId: id, active: true },
          data: { active: false, endsAt: new Date(), isPrimary: false },
        });
      }
      return emp;
    });

    this.logger.info({
      event: 'employee.status_changed',
      employeeId: id,
      from: employee.status,
      to: next,
      reason: reason ?? null,
    });
    return updated;
  }

  // Change the role on the employee's primary active assignment. Used by
  // "edit role" in the admin panel; the gateway revokes sessions afterwards
  // because the role travels inside the JWT.
  async setPrimaryRole(id: string, role: string, reason?: string) {
    if (!ROLES.has(role as BranchRole)) {
      throw new BadRequestException(
        `role must be one of ${[...ROLES].join(', ')}`,
      );
    }
    const assignment = await this.prisma.branchAssignment.findFirst({
      where: { employeeId: id, active: true, isPrimary: true },
    });
    if (!assignment) {
      throw new NotFoundException('No active primary assignment for this employee');
    }
    const updated = await this.prisma.branchAssignment.update({
      where: { id: assignment.id },
      data: { role: role as BranchRole },
    });
    this.logger.info({
      event: 'employee.role_changed',
      employeeId: id,
      assignmentId: assignment.id,
      from: assignment.role,
      to: role,
      reason: reason ?? null,
    });
    return updated;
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
