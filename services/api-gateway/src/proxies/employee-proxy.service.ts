import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseProxyService } from '../common/base-proxy.service';

@Injectable()
export class EmployeeProxyService extends BaseProxyService {
  private readonly baseUrl: string;
  private readonly authHeaders: Record<string, string>;

  constructor(
    httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    super(httpService);
    this.baseUrl = this.configService.getOrThrow<string>('services.employees');
    this.authHeaders = {
      'x-internal-api-key': this.configService.getOrThrow<string>(
        'internalApiKeys.employees',
      ),
    };
  }

  async getEmployeeByAuthUserId(authUserId: string) {
    return this.get(`${this.baseUrl}/api/employees/auth/${authUserId}`, this.authHeaders);
  }

  async getEmployeeById(id: string) {
    return this.get(`${this.baseUrl}/api/employees/${id}`, this.authHeaders);
  }

  async listEmployees(branchId?: string) {
    const qs = branchId ? `?branchId=${encodeURIComponent(branchId)}` : '';
    return this.get(`${this.baseUrl}/api/employees${qs}`, this.authHeaders);
  }

  async createEmployee(data: any) {
    return this.post(`${this.baseUrl}/api/employees`, data, this.authHeaders);
  }

  async createAssignment(data: any) {
    return this.post(`${this.baseUrl}/api/assignments`, data, this.authHeaders);
  }

  async transferEmployee(data: any) {
    return this.post(`${this.baseUrl}/api/assignments/transfer`, data, this.authHeaders);
  }

  async getActiveAssignments(employeeId: string) {
    return this.get(`${this.baseUrl}/api/assignments/active/${employeeId}`, this.authHeaders);
  }
}
