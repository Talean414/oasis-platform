import { SetMetadata } from '@nestjs/common';

// Import the enum so typos like 'BRANCH_ADMIM' are caught at compile time,
// not discovered at runtime when a role check silently fails in production.
// Using string union here since gateway doesn't depend on prisma-auth directly.
export type GatewayRole =
  | 'SUPER_ADMIN'
  | 'BRANCH_ADMIN'
  | 'MANAGER'
  | 'EMPLOYEE';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: GatewayRole[]) =>
  SetMetadata(ROLES_KEY, roles);
