import {
  Body,
  Controller,
  Get,
  Headers,
  NotFoundException,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthProxyService } from '../../proxies/auth-proxy.service';
import { EmployeeProxyService } from '../../proxies/employee-proxy.service';
import { InventoryProxyService } from '../../proxies/inventory-proxy.service';
import { OrdersProxyService } from '../../proxies/orders-proxy.service';
import { PricingProxyService } from '../../proxies/pricing-proxy.service';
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

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
export class GatewayController {
  constructor(
    private readonly authProxy: AuthProxyService,
    private readonly ordersProxy: OrdersProxyService,
    private readonly inventoryProxy: InventoryProxyService,
    private readonly pricingProxy: PricingProxyService,
    private readonly employeeProxy: EmployeeProxyService,
  ) {}

  // ── Auth ──────────────────────────────────────────────────────────────────

  @Public()
  @Post('auth/register')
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

  // NOTE: /employees/me must be BEFORE /employees/:id
  @Get('employees/me')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getMe(@CurrentUser() user: AuthUser) {
    const employee = await this.employeeProxy.getEmployeeByAuthUserId(
      user.userId,
    );
    if (!employee) {
      throw new NotFoundException('Employee record not found');
    }
    return employee;
  }

  @Post('employees')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async createEmployee(@Body() body: any) {
    return this.employeeProxy.createEmployee(body);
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
    return this.employeeProxy.createAssignment({
      ...body,
      assignedBy: user.userId,
    });
  }

  @Post('assignments/transfer')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN')
  async transferEmployee(@Body() body: any) {
    return this.employeeProxy.transferEmployee(body);
  }

  @Get('assignments/active/:employeeId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getActiveAssignments(@Param('employeeId') employeeId: string) {
    return this.employeeProxy.getActiveAssignments(employeeId);
  }

  // ── Orders ────────────────────────────────────────────────────────────────

  @Get('orders')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getOrders(
    @CurrentUser() user: AuthUser,
    @Query('branchId') branchId?: string,
    @Query('status') status?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    const effectiveBranchId =
      user.role === 'SUPER_ADMIN' ? branchId : user.branchId;

    return this.ordersProxy.getOrders({
      branchId: effectiveBranchId,
      status,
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
    // Do NOT inject userId — the order DTO does not accept it.
    // employeeId comes from the app payload directly.
    return this.ordersProxy.createOrder(body, { authorization });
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
      { ...body, approvedBy: user.userId },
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

  // NOTE: /products/search must be BEFORE /products/:id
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
  @Roles('SUPER_ADMIN')
  async createProduct(@Body() body: any) {
    return this.inventoryProxy.createProduct(body);
  }

  @Patch('products/:id')
  @Roles('SUPER_ADMIN')
  async updateProduct(@Param('id') id: string, @Body() body: any) {
    return this.inventoryProxy.updateProduct(id, body);
  }

  @Patch('products/:id/discontinue')
  @Roles('SUPER_ADMIN')
  async discontinueProduct(@Param('id') id: string) {
    return this.inventoryProxy.discontinueProduct(id);
  }

  @Patch('products/:id/reactivate')
  @Roles('SUPER_ADMIN')
  async reactivateProduct(@Param('id') id: string) {
    return this.inventoryProxy.reactivateProduct(id);
  }

  // ── Global Inventory ──────────────────────────────────────────────────────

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

  @Get('global-inventory/:productId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getGlobalInventory(@Param('productId') productId: string) {
    return this.inventoryProxy.getGlobalInventory(productId);
  }

  @Post('global-inventory/:productId/add-stock')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async addGlobalStock(
    @Param('productId') productId: string,
    @Body() body: { quantity: number; reason?: string },
    @CurrentUser() user: AuthUser,
  ) {
    return this.inventoryProxy.addGlobalStock(productId, {
      ...body,
      performedBy: user.userId,
    });
  }

  // ── Transfers ─────────────────────────────────────────────────────────────

  @Post('transfers')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async transferToBranch(@Body() body: any, @CurrentUser() user: AuthUser) {
    const destinationBranchId =
      user.role === 'SUPER_ADMIN' ? body.destinationBranchId : user.branchId;

    return this.inventoryProxy.transferToBranch({
      ...body,
      destinationBranchId,
      performedBy: user.userId,
    });
  }

 // ── Branch Inventory ──────────────────────────────────────────────────────

@Get('branch-inventory')
@Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
async getBranchInventory(@CurrentUser() user: AuthUser) {
  return this.inventoryProxy.getBranchInventory(user.branchId);
}

// ─────────────────────────────────────────────────────────────
// LOW STOCK ALERTS
// ─────────────────────────────────────────────────────────────

@Get('inventory/alerts/global')
@Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
async getGlobalAlerts() {
  return this.inventoryProxy.getGlobalLowStockAlerts();
}

@Get('inventory/alerts/:branchId')
@Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
async getBranchAlerts(
  @Param('branchId') branchId: string,
) {
  return this.inventoryProxy.getBranchLowStockAlerts(
    branchId,
  );
}

@Patch('inventory/threshold/global/:productId')
@Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
async updateGlobalThreshold(
  @Param('productId') productId: string,
  @Body() body: any,
) {
  return this.inventoryProxy.updateGlobalThreshold(
    productId,
    body.threshold,
  );
}

@Patch('inventory/threshold/:branchId/:productId')
@Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
async updateBranchThreshold(
  @Param('branchId') branchId: string,

  @Param('productId') productId: string,

  @Body() body: any,
) {
  return this.inventoryProxy.updateBranchThreshold(
    branchId,
    productId,
    body.threshold,
  );
}

  // ── Reservations ──────────────────────────────────────────────────────────

  @Post('reservations')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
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
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async completeReservation(
    @Param('reservationId') reservationId: string,
    @Headers('authorization') authorization: string,
  ) {
    return this.inventoryProxy.completeReservation(reservationId, {
      authorization,
    });
  }

  @Patch('reservations/:reservationId/release')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async releaseReservation(
    @Param('reservationId') reservationId: string,
    @Headers('authorization') authorization: string,
  ) {
    return this.inventoryProxy.releaseReservation(reservationId, {
      authorization,
    });
  }

  // ── Pricing ───────────────────────────────────────────────────────────────

  @Get('pricing/config/primary-branch')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async getPrimaryBranch() {
    return this.pricingProxy.getPrimaryBranch();
  }

  // NOTE: static route must be BEFORE parameterized routes
  @Get('pricing/:branchId/:productId/effective')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getEffectivePrice(
    @Param('branchId') branchId: string,
    @Param('productId') productId: string,
  ) {
    return this.pricingProxy.getEffectivePrice(branchId, productId);
  }

  @Get('pricing/:branchId/:productId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getPrices(
    @Param('branchId') branchId: string,
    @Param('productId') productId: string,
  ) {
    return this.pricingProxy.getProductPrices(branchId, productId);
  }

  @Post('pricing')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async createPrice(@Body() body: any, @CurrentUser() user: AuthUser) {
    return this.pricingProxy.createPrice({
      ...body,
      createdBy: user.userId,
      branchId: user.role === 'SUPER_ADMIN' ? body.branchId : user.branchId,
    });
  }

  @Patch('pricing/:priceId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER')
  async updatePrice(
    @Param('priceId') priceId: string,
    @Body() body: any,
    @CurrentUser() user: AuthUser,
  ) {
    return this.pricingProxy.updatePrice(priceId, {
      ...body,
      changedBy: user.userId,
    });
  }

  // ── Recommendations ───────────────────────────────────────────────────────

  @Get('recommendations/:branchId/:productId')
  @Roles('SUPER_ADMIN', 'BRANCH_ADMIN', 'MANAGER', 'EMPLOYEE')
  async getRecommendations(
    @Param('branchId') branchId: string,
    @Param('productId') productId: string,
  ) {
    return this.pricingProxy.getRecommendation(branchId, productId);
  }
}
