// Real-Postgres tests for employee lifecycle (Step 9, S9): suspend / reactivate /
// terminate / role edit, and the fail-closed branch-access check.
//
// Requires EMPLOYEE_TEST_DATABASE_URL pointing at a database whose name
// contains "test". The suite truncates tables before each test.

import { ConfigService } from '@nestjs/config';
import { EmployeesService } from '../src/modules/employees/services/employees.service';
import { AssignmentsService } from '../src/modules/assignments/services/assignments.service';
import { PrismaService } from '../src/prisma/prisma.service';

jest.setTimeout(120_000);

const silentLogger = { info: () => undefined, warn: () => undefined, error: () => undefined };

function connectTestPrisma(): PrismaService {
  const url = process.env.EMPLOYEE_TEST_DATABASE_URL;
  if (!url) throw new Error('EMPLOYEE_TEST_DATABASE_URL is required');
  if (!/test/i.test(new URL(url).pathname)) {
    throw new Error('Refusing to run: database name must contain "test"');
  }
  const config = { get: (key: string) => (key === 'DATABASE_URL' ? url : undefined) } as unknown as ConfigService;
  return new PrismaService(config);
}

describe('Employee lifecycle (real Postgres)', () => {
  let prisma: PrismaService;
  let employees: EmployeesService;
  let assignments: AssignmentsService;

  beforeAll(async () => {
    prisma = connectTestPrisma();
    await prisma.$connect();
    employees = new EmployeesService(silentLogger as any, prisma);
    assignments = new AssignmentsService(silentLogger as any, prisma);
  });

  afterAll(async () => {
    await prisma?.$disconnect();
  });

  beforeEach(async () => {
    await prisma.$executeRawUnsafe(
      'TRUNCATE "branch_assignments", "employees" RESTART IDENTITY CASCADE',
    );
  });

  async function hire(authUserId: string, branchId = 'boutique', role: any = 'EMPLOYEE') {
    const employee = await prisma.employee.create({
      data: { authUserId, firstName: 'Test', lastName: 'Staff' },
    });
    await prisma.branchAssignment.create({
      data: {
        employeeId: employee.id,
        branchId,
        role,
        assignedBy: 'test-admin',
        startsAt: new Date(),
        active: true,
        isPrimary: true,
      },
    });
    return employee;
  }

  it('grants branch access to an active employee', async () => {
    await hire('user-1');
    const result = await assignments.validateBranchAccess('user-1', 'boutique');
    expect(result.found).toBe(true);
  });

  it('suspension blocks branch access without deleting the record', async () => {
    const emp = await hire('user-1');
    await employees.setEmployeeStatus(emp.id, 'SUSPENDED', 'attendance');
    const result = await assignments.validateBranchAccess('user-1', 'boutique');
    expect(result).toEqual({ found: false, reason: 'employee_not_active' });
    const reloaded = await prisma.employee.findUnique({ where: { id: emp.id } });
    expect(reloaded?.status).toBe('SUSPENDED');
  });

  it('reactivation restores branch access', async () => {
    const emp = await hire('user-1');
    await employees.setEmployeeStatus(emp.id, 'SUSPENDED');
    await employees.setEmployeeStatus(emp.id, 'ACTIVE');
    const result = await assignments.validateBranchAccess('user-1', 'boutique');
    expect(result.found).toBe(true);
  });

  it('termination closes active assignments (record kept)', async () => {
    const emp = await hire('user-1');
    await employees.setEmployeeStatus(emp.id, 'TERMINATED', 'resigned');
    const reloaded = await prisma.employee.findUnique({ where: { id: emp.id } });
    expect(reloaded?.status).toBe('TERMINATED');
    const open = await prisma.branchAssignment.count({ where: { employeeId: emp.id, active: true } });
    expect(open).toBe(0);
  });

  it('terminated staff cannot validate branch access even with an identical auth id', async () => {
    const emp = await hire('user-1');
    await employees.setEmployeeStatus(emp.id, 'TERMINATED');
    const result = await assignments.validateBranchAccess('user-1', 'boutique');
    expect(result.found).toBe(false);
  });

  it('role edit changes the primary active assignment', async () => {
    const emp = await hire('user-1', 'boutique', 'EMPLOYEE');
    const updated = await employees.setPrimaryRole(emp.id, 'MANAGER', 'promotion');
    expect(updated.role).toBe('MANAGER');
    const result = await assignments.validateBranchAccess('user-1', 'boutique');
    expect(result.found && result.assignment.role).toBe('MANAGER');
  });

  it('rejects an invalid role', async () => {
    const emp = await hire('user-1');
    await expect(employees.setPrimaryRole(emp.id, 'SUPERUSER')).rejects.toThrow();
  });

  it('rejects an invalid status', async () => {
    const emp = await hire('user-1');
    await expect(employees.setEmployeeStatus(emp.id, 'FIRED')).rejects.toThrow();
  });

  it('ON_LEAVE staff keep branch access (documented decision)', async () => {
    const emp = await hire('user-1');
    await employees.setEmployeeStatus(emp.id, 'ON_LEAVE');
    const result = await assignments.validateBranchAccess('user-1', 'boutique');
    expect(result.found).toBe(true);
  });
});
