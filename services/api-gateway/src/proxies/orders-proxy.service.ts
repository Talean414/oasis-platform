import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BaseProxyService } from '../common/base-proxy.service';

@Injectable()
export class OrdersProxyService extends BaseProxyService {
  private readonly baseUrl: string;

  constructor(
    httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    super(httpService);
    this.baseUrl = this.configService.getOrThrow<string>('services.orders');
  }

  async createOrder(body: any, headers?: Record<string, string>) {
    return this.post(`${this.baseUrl}/api/orders`, body, headers);
  }

  async approveOrder(orderId: string, body: any, headers?: Record<string, string>) {
    return this.patch(`${this.baseUrl}/api/approvals/${orderId}`, body, headers);
  }

  async getOrders(params: {
    branchId?: string;
    employeeId?: string;
    status?: string;
    since?: string;
    limit?: number;
    offset?: number;
  }) {
    const query = new URLSearchParams();
    if (params.branchId) query.set('branchId', params.branchId);
    if (params.employeeId) query.set('employeeId', params.employeeId);
    if (params.status) query.set('status', params.status);
    if (params.since) query.set('since', params.since);
    if (params.limit) query.set('limit', String(params.limit));
    if (params.offset) query.set('offset', String(params.offset));
    const qs = query.toString();
    return this.get(`${this.baseUrl}/api/orders${qs ? `?${qs}` : ''}`);
  }
}
