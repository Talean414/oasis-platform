import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseProxyService } from '../common/base-proxy.service';

@Injectable()
export class EmployeeProxyService extends BaseProxyService {
  private readonly baseUrl: string;

  constructor(
    httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    super(httpService);
    this.baseUrl = this.configService.getOrThrow<string>('services.employees');
  }

  async getEmployeeByAuthUserId(authUserId: string) {
    return this.get(`${this.baseUrl}/api/employees/auth/${authUserId}`);
  }

  async getEmployeeById(id: string) {
    return this.get(`${this.baseUrl}/api/employees/${id}`);
  }

  async createEmployee(data: any) {
    return this.post(`${this.baseUrl}/api/employees`, data);
  }

  async createAssignment(data: any) {
    return this.post(`${this.baseUrl}/api/assignments`, data);
  }

  async transferEmployee(data: any) {
    return this.post(`${this.baseUrl}/api/assignments/transfer`, data);
  }

  async getActiveAssignments(employeeId: string) {
    return this.get(`${this.baseUrl}/api/assignments/active/${employeeId}`);
  }
}
