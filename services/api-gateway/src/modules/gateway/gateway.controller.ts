import { randomInt } from 'node:crypto';
import {
  BadRequestException,
  Body,
  Delete,
  Controller,
  ForbiddenException,
  Get,
  Header,
  Headers,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer';
import { FeatureGuard } from '../../features/feature.guard';
import { RequireFeature } from '../../features/feature.decorator';
import { AuthProxyService } from '../../proxies/auth-proxy.service';
import { EmployeeProxyService } from '../../proxies/employee-proxy.service';
import { InventoryProxyService } from '../../proxies/inventory-proxy.service';
import { OrdersProxyService } from '../../proxies/orders-proxy.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

interface AuthUser {
  userId: string;
  email: string;
  role: string;
  branchId: string;
  sessionId: string;
}

/**
 * Employees never see that a discount was reviewed, who reviewed it
 * or what they said. Strips those fields from any discount in a payload.
 */
const REVIEW_FIELDS = ['reviewedBy', 'reviewedAt', 'reviewNote'] as const;

function hideReviewFromCashier(discount: any) {
  if (!discount || typeof discount !== 'object') return discount;
  const copy = { ...discount };
  for (const f of REVIEW_FIELDS) delete copy[f];
  return copy;
}

function forCashier(payload: any, role: string | undefined) {
  if (role !== 'EMPLOYEE' || !payload) return payload;
  if (Array.isArray(payload)) return payload.map(hideReviewFromCashier);
  if (Array.isArray(payload.discounts)) {
    return { ...payload, discounts: payload.discounts.map(hideReviewFromCashier) };
  }
  if (payload.discount) return { ...payload, discount: hideReviewFromCashier(payload.discount) };
  return payload;
}

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class GatewayController {
  constructor(
    private readonly authProxy: AuthProxyService,
    private readonly ordersProxy: OrdersProxyService,
    private readonly inventoryProxy: InventoryProxyService,
    private readonly employeeProxy: EmployeeProxyService,
  ) {}

  // Storefront delivery is currently served by boutique only. Admins have the
  // same permissions, scoped to their branch at the gateway.
  private ensureBoutiqueAdmin(user: AuthUser) {
    if (user.role !== 'SUPER_ADMIN' && user.branchId !== 'boutique') {
      throw new ForbiddenException('Storefront settings are scoped to boutique');
    }
  }

  @Get('storefront/dispatch')
  @Header('Cache-Control', 'no-store')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  listStorefrontDispatch(@CurrentUser() user: AuthUser, @Query('cursor') cursor?: string) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.listStorefrontDispatch(cursor); }

  @Get('storefront/dispatch/:orderId')
  @Header('Cache-Control', 'no-store')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  storefrontDispatch(@CurrentUser() user: AuthUser, @Param('orderId') id: string) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.storefrontDispatch(id); }
  @Get('storefront/dispatch/:orderId/photo')
  @Header('Cache-Control', 'no-store')
  @Header('X-Content-Type-Options', 'nosniff')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  storefrontDispatchPhoto(@CurrentUser() user: AuthUser, @Param('orderId') id: string) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.storefrontDispatchPhoto(id); }

  @Put('storefront/dispatch/:orderId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  updateStorefrontDispatch(@CurrentUser() user: AuthUser, @Param('orderId') id: string, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    return this.ordersProxy.updateStorefrontDispatch(id, { status: body?.status, waybill: body?.waybill, actualCostCents: body?.actualCostCents, version: body?.version, proof: body?.proof, updatedBy: user.userId });
  }

  @Get('storefront/reconciliation/orders/:orderId/stk-observations')
  @Header('Cache-Control', 'no-store')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  boutiqueStkObservations(@CurrentUser() user: AuthUser, @Param('orderId') id: string) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.boutiqueStkObservations(id); }

  @Get('storefront/reconciliation/unresolved-prompts')
  @Header('Cache-Control', 'no-store')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  unresolvedBoutiquePrompts(@CurrentUser() user: AuthUser, @Query('afterOrderId') cursor?: string) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.unresolvedBoutiquePrompts(cursor); }

  @Get('storefront/reconciliation/unlinked-payments')
  @Header('Cache-Control', 'no-store')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  unlinkedStorefrontPayments(@CurrentUser() user: AuthUser, @Query('afterPaymentId') cursor?: string) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.unlinkedStorefrontPayments(cursor); }

  @Get('storefront/checkout/issues')
  @Header('Cache-Control', 'no-store')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  storefrontCheckoutIssues(@CurrentUser() user: AuthUser) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.storefrontCheckoutIssues(); }

  @Get('storefront/settings')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  storefrontSettings(@CurrentUser() user: AuthUser) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.storefrontSettings(); }
  @Put('storefront/settings')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  updateStorefrontSettings(@CurrentUser() user: AuthUser, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    // Never trust the client for audit identity.
    return this.ordersProxy.updateStorefrontSettings({ catalogueEnabled: body?.catalogueEnabled, pickupEnabled: body?.pickupEnabled, deliveryEnabled: body?.deliveryEnabled, version: body?.version, updatedBy: user.userId });
  }

  @Get('delivery/packing/:variantId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  getDeliveryPacking(@CurrentUser() user: AuthUser, @Param('variantId') id: string) { this.ensureBoutiqueAdmin(user); return this.inventoryProxy.getDeliveryPacking(id); }
  @Put('delivery/packing/:variantId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  setDeliveryPacking(@CurrentUser() user: AuthUser, @Param('variantId') id: string, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    return this.inventoryProxy.setDeliveryPacking(id, { weightGrams: body?.weightGrams, bulky: body?.bulky, ...(body?.dimensions !== undefined ? { dimensions: body.dimensions } : {}), updatedBy: user.userId });
  }

  @Get('delivery/station-options')
  @Header('Cache-Control', 'no-store')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  stationOptions(@CurrentUser() user: AuthUser, @Query('cursor') cursor?: string) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.stationOptions(cursor); }
  @Put('delivery/station-options/:id')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  updateStationOptions(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    return this.ordersProxy.updateStationOptions(id, { active: body?.active, supportsPickup: body?.supportsPickup, supportsDoor: body?.supportsDoor, version: body?.version, actor: user.userId });
  }

  @Post('delivery/zones/import')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  importDeliveryZones(@CurrentUser() user: AuthUser, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    return this.ordersProxy.importDeliveryZones({ csv: body?.csv, dryRun: body?.dryRun, previewHash: body?.previewHash, actor: user.userId });
  }
  @Put('delivery/routes/:id/active')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  setDeliveryRouteActive(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    return this.ordersProxy.setDeliveryRouteActive(id, { active: body?.active, version: body?.version, actor: user.userId });
  }
  @Put('delivery/carriers/:id/active')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  setDeliveryCarrierActive(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    return this.ordersProxy.setDeliveryCarrierActive(id, { active: body?.active, version: body?.version, actor: user.userId });
  }

  @Get('delivery/zone-cards')
  @Header('Cache-Control', 'no-store')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  deliveryZoneCards(@CurrentUser() user: AuthUser) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.deliveryZoneCards(); }
  @Put('delivery/zone-cards/:carrierId/:zone')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  replaceDeliveryZoneCard(@CurrentUser() user: AuthUser, @Param('carrierId') carrierId: string, @Param('zone') zone: string, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    return this.ordersProxy.replaceDeliveryZoneCard(carrierId, zone, { version: body?.version, rates: body?.rates, actor: user.userId });
  }

  @Post('delivery/stations/import')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  importDeliveryStations(@CurrentUser() user: AuthUser, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    return this.ordersProxy.importDeliveryStations({ csv: body?.csv, dryRun: body?.dryRun, previewHash: body?.previewHash, actor: user.userId });
  }

  @Get('delivery/route-rate-cards')
  @Header('Cache-Control', 'no-store')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  routeRateCards(@CurrentUser() user: AuthUser) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.routeRateCards(); }
  @Put('delivery/route-rate-cards/:id')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  replaceRouteRateCard(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() body: any) {
    this.ensureBoutiqueAdmin(user);
    return this.ordersProxy.replaceRouteRateCard(id, { version: body?.version, rates: body?.rates, actor: user.userId });
  }

  @Get('delivery/config')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  deliveryConfig(@CurrentUser() user: AuthUser) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.deliveryConfig(); }
  @Post('delivery/config/channels')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  createDeliveryChannel(@CurrentUser() user: AuthUser, @Body() body: unknown) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.createDeliveryChannel(body); }
  @Put('delivery/config/channels/:id')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  updateDeliveryChannel(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() body: unknown) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.updateDeliveryChannel(id, body); }
  @Post('delivery/config/channels/:id/branches')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  createDeliveryBranch(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() body: unknown) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.createDeliveryBranch(id, body); }
  @Put('delivery/config/branches/:id')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  updateDeliveryBranch(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() body: unknown) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.updateDeliveryBranch(id, body); }
  @Put('delivery/config/branches/:id/tiers')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  replaceDeliveryTiers(@CurrentUser() user: AuthUser, @Param('id') id: string, @Body() body: unknown) { this.ensureBoutiqueAdmin(user); return this.ordersProxy.replaceDeliveryTiers(id, body); }

  // ── Auth ──────────────────────────────────────────────────────────────────

  // Registration is admin-only: accounts are provisioned via the onboarding
  // flow, never self-service. (This was previously @Public — anyone on the
  // internet could create a valid credential set.)
  @Post('auth/register')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async register(@Body() body: any) {
    return this.authProxy.register(body);
  }

  @Public()
  @Post('auth/login')
  async login(@Body() body: any) {
    return this.authProxy.login(body);
  }

  @Public()
  @Post('auth/refresh')
  async refresh(@Body() body: any) {
    return this.authProxy.refreshToken(body.refreshToken);
  }

  // ── Employees ─────────────────────────────────────────────────────────────

  @Get('employees/me')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getMe(@CurrentUser() user: AuthUser) {
    const employee = await this.employeeProxy.getEmployeeByAuthUserId(user.userId);
    if (!employee) throw new NotFoundException('Employee record not found');
    return employee;
  }

  @Post('employees')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async createEmployee(@Body() body: any) {
    return this.employeeProxy.createEmployee(body);
  }

  // List employees — BRANCH_ADMIN is always forced to their own branch
  // regardless of any branchId query string, mirroring GET /orders below.
  @Get('employees')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async listEmployees(@CurrentUser() user: AuthUser, @Query('branchId') branchId?: string) {
    const effectiveBranchId = user.role === 'SUPER_ADMIN' ? branchId : user.branchId;
    return this.employeeProxy.listEmployees(effectiveBranchId);
  }

  // Orchestrated onboarding: register auth user → create employee profile →
  // create branch assignment. No automatic rollback on partial failure —
  // no delete/deactivate endpoint exists anywhere to compensate with, and
  // building saga infrastructure for a single trusted admin's tool isn't
  // worth it. Instead each failure names exactly which step failed and
  // which ID was already created, so it can be manually retried/cleaned up.
  @Post('employees/onboard')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async onboardEmployee(
    @Body()
    body: {
      email: string;
      password: string;
      firstName: string;
      lastName: string;
      nationalId?: string;
      phoneNumber?: string;
      branchId?: string;
      role: string;
    },
    @CurrentUser() user: AuthUser,
  ) {
    const authUser = await this.authProxy.register({
      email: body.email,
      password: body.password,
      phoneNumber: body.phoneNumber,
    });

    let employee: any;
    try {
      employee = await this.employeeProxy.createEmployee({
        authUserId: authUser.id,
        firstName: body.firstName,
        lastName: body.lastName,
        nationalId: body.nationalId,
        phoneNumber: body.phoneNumber,
      });
    } catch (err: any) {
      throw new InternalServerErrorException(
        `Auth user ${authUser.id} was created but the employee profile failed — ` +
          `retry by creating the employee profile with authUserId ${authUser.id}. (${err?.message ?? 'unknown error'})`,
      );
    }

    try {
      const assignment = await this.employeeProxy.createAssignment({
        employeeId: employee.id,
        branchId: user.role === 'SUPER_ADMIN' ? body.branchId : user.branchId,
        role: body.role,
        assignedBy: user.userId,
        startsAt: new Date().toISOString(),
        active: true,
      });
      return { authUserId: authUser.id, employee, assignment };
    } catch (err: any) {
      throw new InternalServerErrorException(
        `User and employee profile were created (employeeId ${employee.id}) but the branch ` +
          `assignment failed — retry via the branch assignment step using this employeeId. (${err?.message ?? 'unknown error'})`,
      );
    }
  }

  @Get('employees/:id')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getEmployee(@Param('id') id: string) {
    return this.employeeProxy.getEmployeeById(id);
  }

  // ── Assignments ───────────────────────────────────────────────────────────

  @Post('assignments')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async createAssignment(@Body() body: any, @CurrentUser() user: AuthUser) {
    return this.employeeProxy.createAssignment({ ...body, assignedBy: user.userId });
  }

  @Post('assignments/transfer')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async transferEmployee(@Body() body: any, @CurrentUser() user: AuthUser) {
    // TransferAssignmentDto requires assignedBy — inject it from the
    // authenticated caller rather than trusting the client to supply it,
    // matching the sibling createAssignment endpoint above.
    const result = await this.employeeProxy.transferEmployee({ ...body, assignedBy: user.userId });
    // Branch and role travel in the JWT — revoke the employee's sessions so
    // the old branch/role stops working immediately.
    try {
      const employee = body?.employeeId ? await this.employeeProxy.getEmployeeById(body.employeeId) : null;
      if (employee?.authUserId) {
        await this.authProxy.internalRevokeSessions(employee.authUserId);
      }
    } catch {
      // Transfer itself succeeded — a revoke hiccup must not undo it. The
      // session dies at its TTL regardless; log happens downstream.
    }
    return result;
  }

  @Get('assignments/active/:employeeId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getActiveAssignments(@Param('employeeId') employeeId: string) {
    return this.employeeProxy.getActiveAssignments(employeeId);
  }

  // ── Employee lifecycle (Step 9, flag employees.lifecycle) ─────────────────
  // suspend / reactivate / terminate / reset-password / edit-role.
  // BRANCH_ADMIN may only act on employees whose current branch is their own
  // (active assignment, or the most recent one if the employee was already
  // terminated). SUPER_ADMIN is unscoped. Auth sessions are revoked
  // synchronously because role/branch/status travel inside the JWT.

  private async assertCanManageEmployee(user: AuthUser, employeeId: string) {
    const employee = await this.employeeProxy.getEmployeeById(employeeId).catch(() => null);
    if (!employee) throw new NotFoundException('Employee not found');
    if (user.role === 'SUPER_ADMIN') return employee;
    const assignments: any[] = Array.isArray(employee.assignments) ? employee.assignments : [];
    const active = assignments.filter((a) => a.active);
    const pool = active.length > 0 ? active : assignments;
    const ref = [...pool].sort((a, b) =>
      String(b.startsAt ?? b.createdAt ?? '').localeCompare(String(a.startsAt ?? a.createdAt ?? '')),
    )[0];
    if (!ref || ref.branchId !== user.branchId) {
      throw new ForbiddenException('You can only manage employees in your own branch');
    }
    return employee;
  }

  @Post('employees/:id/suspend')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  @RequireFeature('employees.lifecycle')
  @UseGuards(FeatureGuard)
  async suspendEmployee(@Param('id') id: string, @Body() body: { reason?: string }, @CurrentUser() user: AuthUser) {
    const employee = await this.assertCanManageEmployee(user, id);
    await this.employeeProxy.setEmployeeStatus(id, 'SUSPENDED', body?.reason);
    await this.authProxy.internalSetUserStatus(employee.authUserId, 'SUSPENDED');
    return { id, status: 'SUSPENDED' };
  }

  @Post('employees/:id/reactivate')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  @RequireFeature('employees.lifecycle')
  @UseGuards(FeatureGuard)
  async reactivateEmployee(@Param('id') id: string, @Body() body: { reason?: string }, @CurrentUser() user: AuthUser) {
    const employee = await this.assertCanManageEmployee(user, id);
    await this.employeeProxy.setEmployeeStatus(id, 'ACTIVE', body?.reason);
    await this.authProxy.internalSetUserStatus(employee.authUserId, 'ACTIVE');
    return { id, status: 'ACTIVE' };
  }

  @Post('employees/:id/terminate')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  @RequireFeature('employees.lifecycle')
  @UseGuards(FeatureGuard)
  async terminateEmployee(@Param('id') id: string, @Body() body: { reason?: string }, @CurrentUser() user: AuthUser) {
    const employee = await this.assertCanManageEmployee(user, id);
    await this.employeeProxy.setEmployeeStatus(id, 'TERMINATED', body?.reason);
    await this.authProxy.internalSetUserStatus(employee.authUserId, 'DISABLED');
    return { id, status: 'TERMINATED' };
  }

  @Post('employees/:id/reset-password')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  @RequireFeature('employees.lifecycle')
  @UseGuards(FeatureGuard)
  async resetEmployeePassword(@Param('id') id: string, @Body() body: { newPassword?: string }, @CurrentUser() user: AuthUser) {
    const employee = await this.assertCanManageEmployee(user, id);
    let temporaryPassword: string | undefined;
    let newPassword = body?.newPassword;
    if (newPassword === undefined || newPassword === '') {
      // 14 chars from an unambiguous alphabet — handed to the employee offline
      const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
      temporaryPassword = Array.from({ length: 14 }, () => alphabet[randomInt(alphabet.length)]).join('');
      newPassword = temporaryPassword;
    } else if (typeof newPassword !== 'string' || newPassword.length < 8) {
      throw new BadRequestException('newPassword must be at least 8 characters');
    }
    await this.authProxy.internalResetPassword(employee.authUserId, newPassword);
    return { id, reset: true, ...(temporaryPassword ? { temporaryPassword } : {}) };
  }

  @Patch('employees/:id/role')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  @RequireFeature('employees.lifecycle')
  @UseGuards(FeatureGuard)
  async updateEmployeeRole(@Param('id') id: string, @Body() body: { role?: string; reason?: string }, @CurrentUser() user: AuthUser) {
    const role = body?.role;
    if (!role || !['EMPLOYEE', 'MANAGER', 'BRANCH_ADMIN', 'SUPER_ADMIN'].includes(role)) {
      throw new BadRequestException('role must be one of EMPLOYEE, MANAGER, BRANCH_ADMIN, SUPER_ADMIN');
    }
    if (role === 'SUPER_ADMIN' && user.role !== 'SUPER_ADMIN') {
      throw new ForbiddenException('Only a SUPER_ADMIN can grant the SUPER_ADMIN role');
    }
    const employee = await this.assertCanManageEmployee(user, id);
    await this.employeeProxy.setEmployeeRole(id, role, body?.reason);
    // Role travels in the JWT — revoke so the change applies immediately.
    await this.authProxy.internalRevokeSessions(employee.authUserId);
    return { id, role };
  }

  // ── Orders ────────────────────────────────────────────────────────────────

  @Get('orders')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getOrders(
    @CurrentUser() user: AuthUser,
    @Query('branchId') branchId?: string,
    @Query('employeeId') employeeId?: string,
    @Query('status') status?: string,
    @Query('since') since?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    // An EMPLOYEE caller can only ever see their own order history — derive
    // their employeeId from the authenticated user rather than trusting a
    // client-supplied employeeId, so one employee can't query another's
    // orders by editing the query string.
    if (user.role === 'EMPLOYEE') {
      const employee = await this.employeeProxy.getEmployeeByAuthUserId(user.userId);
      return this.ordersProxy.getOrders({
        branchId: user.branchId,
        employeeId: employee.id,
        status,
        since,
        limit: limit ? parseInt(limit, 10) : undefined,
        offset: offset ? parseInt(offset, 10) : undefined,
      });
    }

    const effectiveBranchId = user.role === 'SUPER_ADMIN' ? branchId : user.branchId;
    return this.ordersProxy.getOrders({
      branchId: effectiveBranchId,
      status,
      since,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    });
  }

  @Post('orders')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async createOrder(
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    const effectiveBranchId = user.role === 'SUPER_ADMIN' ? body.branchId : user.branchId;
    // An employee's orders must be attributed to that employee. Trusting the
    // body's employeeId would let a compromised client file sales under a
    // colleague's name and pollute their history and the cash-up audit.
    let employeeId = body.employeeId;
    if (user.role === 'EMPLOYEE') {
      try {
        const employee = await this.employeeProxy.getEmployeeByAuthUserId(user.userId);
        if (employee?.id) employeeId = employee.id;
      } catch {
        // An account without an employee row keeps the client-supplied id
        // rather than blocking a live sale; order-service still validates it.
      }
    }
    return this.ordersProxy.createOrder(
      { ...body, branchId: effectiveBranchId, employeeId },
      { authorization },
    );
  }

  // Receipt for a complete sale. Same branch scope as the order itself.
  @Get('orders/:orderId/receipt')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getReceipt(@Param('orderId') orderId: string, @CurrentUser() user: AuthUser) {
    return this.ordersProxy.getReceipt(orderId, {
      requestingUserBranchId: user.branchId,
      requestingUserRole: user.role,
    });
  }

  // Audit for a window. Admin only. Branch admins see their own branch, and
  // SUPER_ADMIN may filter by branchId. Scope is enforced in order-service too.
  @Get('orders/audit')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async getAudit(
    @CurrentUser() user: AuthUser,
    @Query('branchId') branchId?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.ordersProxy.getAudit({
      branchId,
      from,
      to,
      requestingUserBranchId: user.branchId,
      requestingUserRole: user.role,
    });
  }

  // One order with its items, payments, amount paid and balance due. Only
  // visible to the order's own branch (or SUPER_ADMIN).
  @Get('orders/:orderId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getOrder(@Param('orderId') orderId: string, @CurrentUser() user: AuthUser) {
    return forCashier(
      await this.ordersProxy.getOrder(orderId, {
        requestingUserBranchId: user.branchId,
        requestingUserRole: user.role,
      }),
      user.role,
    );
  }

  // Takes a cash tender on an order. The employee is taken from the JWT, not the
  // body, so a payment can't be attributed to someone else.
  // Exchange a paid sale: lines go back on the shelf, a zero-value
  // replacement order is created against the original. Exchange only — never
  // a refund. Identity comes from the JWT: the employee record id where the
  // caller is an employee (so the exchange is attributed like a sale), else
  // the auth user id.
  @RequireFeature('pos.returns')
  @UseGuards(FeatureGuard)
  @Post('orders/:orderId/exchange')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async createExchange(
    @Param('orderId') orderId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    const employee = user.role === 'EMPLOYEE'
      ? await this.employeeProxy.getEmployeeByAuthUserId(user.userId)
      : null;
    return this.ordersProxy.createExchange(
      orderId,
      {
        lines: body?.lines,
        items: body?.items,
        reason: body?.reason,
        employeeId: employee?.id ?? user.userId,
        recordedBy: user.userId,
        requestingUserRole: user.role,
        requestingUserBranchId: user.branchId,
      },
      { authorization },
    );
  }

  @Post('orders/:orderId/payments')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async recordPayment(
    @Param('orderId') orderId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    return this.ordersProxy.recordPayment(
      orderId,
      {
        method: body?.method,
        amountTendered: body?.amountTendered,
        recordedBy: user.userId,
        requestingUserBranchId: user.branchId,
        requestingUserRole: user.role,
      },
      { authorization },
    );
  }

  // M-Pesa STK push (S10). Off until payments.mpesa_stk is enabled for the
  // branch. Identity fields come from the JWT, never from the body.
  @RequireFeature('payments.mpesa_stk')
  @UseGuards(FeatureGuard)
  @Post('orders/:orderId/payments/mpesa')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async initiateMpesaStk(
    @Param('orderId') orderId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    return this.ordersProxy.initiateMpesaStk(
      orderId,
      {
        phone: body?.phone,
        recordedBy: user.userId,
        requestingUserRole: user.role,
        requestingUserBranchId: user.branchId,
      },
      { authorization },
    );
  }

  // Buni calls this directly with no JWT. The order-service never trusts
  // the callback body — see its tolerance mode (KCB_CALLBACK_STRICT).
  @Public()
  @Post('payments/mpesa/callback')
  async mpesaCallback(@Body() body: any, @Query('token') token?: string) {
    return this.ordersProxy.mpesaCallback(body, token);
  }

  // Buni IPN — SIGNED by KCB. The raw request bytes and the Signature
  // header are relayed verbatim; the order-service verifies them against
  // the KCB-issued public key (KCB_IPN_PUBLIC_KEY) before doing anything.
  // Always answered so Buni does not retry.
  @Public()
  @Post('payments/kcb/ipn')
  async kcbIpn(@Req() req: any) {
    const rawBody: Buffer | undefined = (req as any)?.rawBody;
    const signature = req?.headers?.['signature'] as string | undefined;
    if (!rawBody) {
      // rawBody capture must stay enabled (main.ts: rawBody: true) — without
      // it the signature cannot be verified and the relay must refuse.
      return { transactionID: '', statusCode: 1, statusMessage: 'IPN relay misconfigured (no raw body)' };
    }
    return this.ordersProxy.kcbIpn(rawBody, signature);
  }

  @Patch('orders/:orderId/approve')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async approveOrder(
    @Param('orderId') orderId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    return this.ordersProxy.approveOrder(
      orderId,
      {
        ...body,
        approvedBy: user.userId,
        requestingUserBranchId: user.branchId,
        requestingUserRole: user.role,
      },
      { authorization },
    );
  }

  // ── Discounts (S6) ────────────────────────────────────────────────────────
  // Off until pos.discounts is enabled. Requester and approver identity, role
  // and branch always come from the JWT, never from the body or query string.

  @RequireFeature('pos.discounts')
  @UseGuards(FeatureGuard)
  @Post('orders/:orderId/discounts')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async requestDiscount(
    @Param('orderId') orderId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    const result = await this.ordersProxy.requestDiscount(
      orderId,
      {
        scope: body?.scope,
        orderItemId: body?.orderItemId,
        kind: body?.kind,
        value: body?.value,
        reason: body?.reason,
        requestedBy: user.userId,
        requestingUserRole: user.role,
        requestingUserBranchId: user.branchId,
      },
      { authorization },
    );
    return forCashier(result, user.role);
  }

  @RequireFeature('pos.discounts')
  @UseGuards(FeatureGuard)
  @Get('orders/:orderId/discounts')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async listDiscounts(@Param('orderId') orderId: string, @CurrentUser() user: AuthUser) {
    return forCashier(
      await this.ordersProxy.listDiscounts(orderId, {
        requestingUserBranchId: user.branchId,
        requestingUserRole: user.role,
      }),
      user.role,
    );
  }

  // Discounts waiting for a decision. Super admin may pick a branch; everyone
  // else sees their own branch only.
  @RequireFeature('pos.discounts')
  @UseGuards(FeatureGuard)
  @Get('discounts/pending')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async listPendingDiscounts(
    @Query('branchId') branchId: string | undefined,
    @CurrentUser() user: AuthUser,
  ) {
    return this.ordersProxy.listPendingDiscounts({
      branchId: user.role === 'SUPER_ADMIN' ? branchId : undefined,
      requestingUserBranchId: user.branchId,
      requestingUserRole: user.role,
    });
  }

  // Applied-at-once discounts that no manager has reviewed yet (review-after branches).
  @RequireFeature('pos.discounts')
  @UseGuards(FeatureGuard)
  @Get('discounts/unreviewed')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async listUnreviewedDiscounts(
    @Query('branchId') branchId: string | undefined,
    @CurrentUser() user: AuthUser,
  ) {
    return this.ordersProxy.listUnreviewedDiscounts({
      branchId: user.role === 'SUPER_ADMIN' ? branchId : undefined,
      requestingUserBranchId: user.branchId,
      requestingUserRole: user.role,
    });
  }

  @RequireFeature('pos.discounts')
  @UseGuards(FeatureGuard)
  @Patch('discounts/:discountId/review')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async reviewDiscount(
    @Param('discountId') discountId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    return this.ordersProxy.reviewDiscount(
      discountId,
      {
        reviewNote: body?.reviewNote,
        reviewedBy: user.userId,
        requestingUserRole: user.role,
        requestingUserBranchId: user.branchId,
      },
      { authorization },
    );
  }

  @RequireFeature('pos.discounts')
  @UseGuards(FeatureGuard)
  @Patch('discounts/:discountId/decision')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async decideDiscount(
    @Param('discountId') discountId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    return this.ordersProxy.decideDiscount(
      discountId,
      {
        decision: body?.decision,
        decisionNote: body?.decisionNote,
        decidedBy: user.userId,
        requestingUserRole: user.role,
        requestingUserBranchId: user.branchId,
      },
      { authorization },
    );
  }

  @RequireFeature('pos.discounts')
  @UseGuards(FeatureGuard)
  @Get('branches/:branchId/discount-threshold')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getDiscountThreshold(@Param('branchId') branchId: string, @CurrentUser() user: AuthUser) {
    return this.ordersProxy.getDiscountThreshold(branchId, {
      requestingUserBranchId: user.branchId,
      requestingUserRole: user.role,
    });
  }

  @RequireFeature('pos.discounts')
  @UseGuards(FeatureGuard)
  @Put('branches/:branchId/discount-threshold')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async setDiscountThreshold(
    @Param('branchId') branchId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    return this.ordersProxy.setDiscountThreshold(
      branchId,
      {
        maxPercent: body?.maxPercent,
        maxAmount: body?.maxAmount,
        reviewAfter: typeof body?.reviewAfter === 'boolean' ? body.reviewAfter : undefined,
        updatedBy: user.userId,
        requestingUserRole: user.role,
        requestingUserBranchId: user.branchId,
      },
      { authorization },
    );
  }

  // ── Products ──────────────────────────────────────────────────────────────

  @Get('products')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async listProducts(
    @Query('status') status?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    return this.inventoryProxy.listProducts({
      status,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    });
  }

  // NOTE: static routes BEFORE parameterised
  @Get('products/search')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async searchProducts(@Query('query') query: string) {
    return this.inventoryProxy.searchProducts(query);
  }

  @Get('products/:id')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getProduct(@Param('id') id: string) {
    return this.inventoryProxy.getProduct(id);
  }

  @Post('products')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async createProduct(@Body() body: any) {
    return this.inventoryProxy.createProduct(body);
  }

  @Patch('products/:id')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async updateProduct(@Param('id') id: string, @Body() body: any) {
    return this.inventoryProxy.updateProduct(id, body);
  }

  @Post('products/:id/images')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024, files: 1 } }))
  async uploadProductImage(@Param('id') id: string, @UploadedFile() file: Express.Multer.File, @Query('replaceImageId') replaceImageId?: string) {
    if (!file) throw new BadRequestException('Image file is required');
    return this.inventoryProxy.uploadProductImage(id, file, replaceImageId);
  }

  @Delete('products/:id/images/:imageId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async deleteProductImage(@Param('id') id: string, @Param('imageId') imageId: string) {
    return this.inventoryProxy.deleteProductImage(id, imageId);
  }

  @Patch('products/variants/:variantId/price')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async updateVariantPrice(@Param('variantId') variantId: string, @Body() body: any) {
    return this.inventoryProxy.updateVariantPrice(variantId, body);
  }

  @Patch('products/:id/discontinue')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async discontinueProduct(@Param('id') id: string) {
    return this.inventoryProxy.discontinueProduct(id);
  }

  @Patch('products/:id/reactivate')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async reactivateProduct(@Param('id') id: string) {
    return this.inventoryProxy.reactivateProduct(id);
  }

  // ── Pricing ───────────────────────────────────────────────────────────────

  @Get('pricing/recommend')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getPriceRecommendation(@Query('wholesalePrice') wholesalePrice?: string) {
    const value = Number(wholesalePrice);
    if (!wholesalePrice || !Number.isFinite(value) || value <= 0) {
      throw new BadRequestException('wholesalePrice must be a positive number');
    }
    return this.inventoryProxy.getPriceRecommendation(value);
  }

  // ── Pairing ───────────────────────────────────────────────────────────────

  @Get('pairing/map/:productId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getPairingMap(@Param('productId') productId: string) {
    return this.inventoryProxy.getPairingMap(productId);
  }

  @Post('pairing/validate/:productId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async validateWholesaleBasket(
    @Param('productId') productId: string,
    @Body() body: any,
  ) {
    return this.inventoryProxy.validateWholesaleBasket(productId, body);
  }

  // ── Global Inventory (warehouse) ──────────────────────────────────────────

  @Get('global-inventory')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async listGlobalInventory(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    return this.inventoryProxy.listGlobalInventory({
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    });
  }

  // NOTE: static sub-routes BEFORE parameterised
  @Get('global-inventory/product/:productId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getGlobalInventoryByProduct(@Param('productId') productId: string) {
    return this.inventoryProxy.getGlobalInventoryByProduct(productId);
  }

  @Get('global-inventory/variant/:variantId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getGlobalInventoryByVariant(@Param('variantId') variantId: string) {
    return this.inventoryProxy.getGlobalInventoryByVariant(variantId);
  }

  // variantId replaces productId — stock is per size now.
  @Post('global-inventory/:variantId/add-stock')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async addGlobalStock(
    @Param('variantId') variantId: string,
    @Body() body: { quantity: number; reason?: string },
    @CurrentUser() user: AuthUser,
  ) {
    return this.inventoryProxy.addGlobalStock(variantId, {
      ...body,
      performedBy: user.userId,
    });
  }

  // ── Shelf Stock (branch loose pairs) ─────────────────────────────────────

  // Returns shelf stock for the calling user's branch.
  // Route renamed from /branch-inventory → /inventory/:branchId
  @Get('inventory/:branchId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getShelfStock(
    @Param('branchId') branchId: string,
    @CurrentUser() user: AuthUser,
  ) {
    // Non-SUPER_ADMIN can only see their own branch shelf.
    const effectiveBranchId =
      user.role === 'SUPER_ADMIN' ? branchId : user.branchId;
    return this.inventoryProxy.getShelfStock(effectiveBranchId);
  }

  // Cross-branch availability — used by storefront (Phase 6).
  @Get('inventory/availability/:variantId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getCrossBranchAvailability(@Param('variantId') variantId: string) {
    return this.inventoryProxy.getCrossBranchAvailability(variantId);
  }

  // ── Low Stock Alerts ──────────────────────────────────────────────────────

  // NOTE: static route /alerts/global BEFORE parameterised /alerts/:branchId
  @Get('inventory/alerts/global')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getGlobalAlerts() {
    return this.inventoryProxy.getGlobalLowStockAlerts();
  }

  @Get('inventory/alerts/:branchId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getBranchAlerts(
    @Param('branchId') branchId: string,
    @CurrentUser() user: AuthUser,
  ) {
    const effectiveBranchId =
      user.role === 'SUPER_ADMIN' ? branchId : user.branchId;
    return this.inventoryProxy.getBranchLowStockAlerts(effectiveBranchId);
  }

  // ── Threshold Management ──────────────────────────────────────────────────

  // variantId replaces productId — thresholds are per size now.
  @Patch('inventory/threshold/global/:variantId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async updateWarehouseThreshold(
    @Param('variantId') variantId: string,
    @Body() body: any,
  ) {
    return this.inventoryProxy.updateWarehouseThreshold(variantId, body.threshold);
  }

  @Patch('inventory/threshold/:branchId/:variantId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async updateShelfThreshold(
    @Param('branchId') branchId: string,
    @Param('variantId') variantId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
  ) {
    const effectiveBranchId =
      user.role === 'SUPER_ADMIN' ? branchId : user.branchId;
    return this.inventoryProxy.updateShelfThreshold(effectiveBranchId, variantId, body.threshold);
  }

  // ── Reservations ──────────────────────────────────────────────────────────

  // Reservations are normally created/settled by order-service internally.
  // These gateway routes are an admin escape hatch only — exposing them to
  // EMPLOYEE would let staff lock or decrement stock outside the order flow.
  @Post('reservations')
  @Roles('SUPER_ADMIN')
  async reserveInventory(
    @Body() body: any,
    @CurrentUser() user: AuthUser,
    @Headers('authorization') authorization: string,
  ) {
    return this.inventoryProxy.reserveInventory(
      { ...body, createdBy: user.userId },
      { authorization },
    );
  }

  @Patch('reservations/:reservationId/complete')
  @Roles('SUPER_ADMIN')
  async completeReservation(
    @Param('reservationId') reservationId: string,
    @Headers('authorization') authorization: string,
  ) {
    return this.inventoryProxy.completeReservation(reservationId, { authorization });
  }

  @Patch('reservations/:reservationId/release')
  @Roles('SUPER_ADMIN')
  async releaseReservation(
    @Param('reservationId') reservationId: string,
    @Headers('authorization') authorization: string,
  ) {
    return this.inventoryProxy.releaseReservation(reservationId, { authorization });
  }

  // ── Warehouse receiving ────────────────────────────────────────────────────────────
  @Post('global-inventory/receive')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async receiveWarehouseStock(@Body() body: any, @CurrentUser() user: AuthUser) {
    // Direct-to-branch deliveries: a non-SUPER_ADMIN may only receive into
    // their own branch. Warehouse receives (no destinationBranchId) are
    // unchanged.
    if (user.role !== 'SUPER_ADMIN' && body.destinationBranchId) {
      body = { ...body, destinationBranchId: user.branchId };
    }
    return this.inventoryProxy.receiveWarehouseStock({ ...body, performedBy: user.userId });
  }

  @Get('global-inventory/packaged')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async listWarehousePackagedStock() {
    return this.inventoryProxy.listWarehousePackagedStock();
  }

  // ── Packaging units ───────────────────────────────────────────────────────────────────────────
  @Post('packaging')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async createPackagingUnit(@Body() body: any) {
    return this.inventoryProxy.createPackagingUnit(body);
  }

  @Get('packaging/:productId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getProductPackaging(
    @Param('productId') productId: string,
    @Query('sizeGroupId') sizeGroupId?: string,
  ) {
    return this.inventoryProxy.getProductPackaging(productId, sizeGroupId);
  }

  @Delete('packaging/unit/:unitId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async deletePackagingUnit(@Param('unitId') unitId: string) {
    return this.inventoryProxy.deletePackagingUnit(unitId);
  }

  // ── Back store ───────────────────────────────────────────────────────────────────
  @Get('inventory/back-store/:branchId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getBackStoreStock(
    @Param('branchId') branchId: string,
    @CurrentUser() user: AuthUser,
  ) {
    const effectiveBranchId =
      user.role === 'SUPER_ADMIN' ? branchId : user.branchId;
    return this.inventoryProxy.getBackStoreStock(effectiveBranchId);
  }

  @Post('inventory/back-store/:branchId/crack-open')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async crackOpenUnits(
    @Param('branchId') branchId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
  ) {
    // Non-SUPER_ADMIN can only crack open units in their own branch's
    // back store — this mutates stock, so the param is never trusted.
    const effectiveBranchId =
      user.role === 'SUPER_ADMIN' ? branchId : user.branchId;
    return this.inventoryProxy.crackOpenUnits(effectiveBranchId, { ...body, performedBy: user.userId });
  }

  // ── Transfers ───────────────────────────────────────────────────────────────────────────
  @Post('transfers')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async transferToBranch(@Body() body: any, @CurrentUser() user: AuthUser) {
    // Non-SUPER_ADMIN: may send stock out of their own branch (source must be
    // theirs), or pull warehouse stock (no source) into their own branch only.
    // Prevents draining another branch's shelf or rerouting warehouse stock.
    if (user.role !== 'SUPER_ADMIN') {
      if (body.sourceBranchId) {
        body = { ...body, sourceBranchId: user.branchId };
      } else {
        body = { ...body, destinationBranchId: user.branchId };
      }
    }
    return this.inventoryProxy.transferToBranch({ ...body, performedBy: user.userId });
  }

  @Post('transfers/packaged')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async transferPackagedUnits(@Body() body: any, @CurrentUser() user: AuthUser) {
    // Packaged transfers are warehouse → branch back store; non-SUPER_ADMIN
    // can only receive into their own branch.
    const destinationBranchId =
      user.role === 'SUPER_ADMIN' ? body.destinationBranchId : user.branchId;
    return this.inventoryProxy.transferPackagedUnits({
      ...body,
      destinationBranchId,
      performedBy: user.userId,
    });
  }

  // ── Size groups ─────────────────────────────────────────────────────────

  @Post('products/:id/size-groups')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async createSizeGroup(@Param('id') productId: string, @Body() body: any) {
    return this.inventoryProxy.createSizeGroup(productId, body);
  }

  @Get('products/:id/size-groups')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async listSizeGroups(@Param('id') productId: string) {
    return this.inventoryProxy.listSizeGroups(productId);
  }

  @Patch('products/size-groups/:groupId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async updateSizeGroup(@Param('groupId') groupId: string, @Body() body: any) {
    return this.inventoryProxy.updateSizeGroup(groupId, body);
  }

}
