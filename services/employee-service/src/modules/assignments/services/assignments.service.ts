import { Injectable } from '@nestjs/common';
import { BranchRole } from '@oasis/prisma-employee';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateAssignmentDto } from '../dto/create-assignment.dto';
import { TransferAssignmentDto } from '../dto/transfer-assignment.dto';

export type ValidateBranchAccessResult =
  | { found: false; reason: 'employee_not_found' }
  | { found: false; reason: 'employee_not_active' }
  | { found: false; reason: 'no_active_assignment' }
  | {
      found: true;
      assignment: {
        id: string;
        role: BranchRole;
        branchId: string;
      };
    };

@Injectable()
export class AssignmentsService {
  constructor(
    @InjectPinoLogger(AssignmentsService.name)
    private readonly logger: PinoLogger,
    private readonly prisma: PrismaService,
  ) {}

  async createAssignment(dto: CreateAssignmentDto) {
    return this.prisma.branchAssignment.create({
      data: {
        employeeId: dto.employeeId,
        branchId: dto.branchId,
        role: dto.role,
        assignedBy: dto.assignedBy,
        startsAt: new Date(dto.startsAt),
        endsAt: dto.endsAt ? new Date(dto.endsAt) : null,
        active: dto.active ?? true,
      },
    });
  }

  async getActiveAssignments(employeeId: string) {
    return this.prisma.branchAssignment.findMany({
      where: { employeeId, active: true },
    });
  }

  async findPrimaryAssignment(employeeId: string) {
    return this.prisma.branchAssignment.findFirst({
      where: { employeeId, active: true, isPrimary: true },
    });
  }

  async deactivateAssignment(assignmentId: string) {
    return this.prisma.branchAssignment.update({
      where: { id: assignmentId },
      data: {
        active: false,
        endsAt: new Date(),
        isPrimary: false,
      },
    });
  }

  async transferEmployee(dto: TransferAssignmentDto) {
    return this.prisma.$transaction(async (tx) => {
      const currentAssignment = await tx.branchAssignment.findFirst({
        where: {
          employeeId: dto.employeeId,
          active: true,
          isPrimary: true,
        },
      });

      if (currentAssignment) {
        await tx.branchAssignment.update({
          where: { id: currentAssignment.id },
          data: {
            active: false,
            endsAt: new Date(),
            isPrimary: false,
          },
        });
      }

      const newAssignment = await tx.branchAssignment.create({
        data: {
          employeeId: dto.employeeId,
          branchId: dto.newBranchId,
          role: dto.role,
          assignedBy: dto.assignedBy,
          startsAt: new Date(),
          active: true,
          isPrimary: true,
          transferReason: dto.transferReason,
        },
      });

      this.logger.info({
        event: 'assignment.transfer',
        employeeId: dto.employeeId,
        fromBranchId: currentAssignment?.branchId ?? null,
        toBranchId: dto.newBranchId,
        newAssignmentId: newAssignment.id,
      });

      return newAssignment;
    });
  }

  async getCurrentBranch(employeeId: string) {
    return this.prisma.branchAssignment.findFirst({
      where: {
        employeeId,
        active: true,
        isPrimary: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async validateBranchAccess(
    authUserId: string,
    branchId: string,
  ): Promise<ValidateBranchAccessResult> {
    const employee = await this.prisma.employee.findUnique({
      where: { authUserId },
    });

    if (!employee) {
      return {
        found: false,
        reason: 'employee_not_found',
      };
    }

    // Suspended/terminated staff authorize nothing, even with a valid
    // session. ON_LEAVE keeps access on purpose (extra hands still wanted).
    if (employee.status === 'SUSPENDED' || employee.status === 'TERMINATED') {
      return {
        found: false,
        reason: 'employee_not_active',
      };
    }

    const assignment = await this.prisma.branchAssignment.findFirst({
      where: {
        employeeId: employee.id,
        branchId,
        active: true,
      },
    });

    if (!assignment) {
      return {
        found: false,
        reason: 'no_active_assignment',
      };
    }

    return {
      found: true,
      assignment: {
        id: assignment.id,
        role: assignment.role,
        branchId: assignment.branchId,
      },
    };
  }
}
