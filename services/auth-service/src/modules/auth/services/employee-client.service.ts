import { HttpService } from '@nestjs/axios';
import {
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class EmployeeClientService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async validateBranchAccess(
    authUserId: string,
    branchId: string,
  ) {
    const baseUrl = this.configService.get<string>('EMPLOYEE_SERVICE_URL');
    const apiKey = this.configService.get<string>('EMPLOYEE_INTERNAL_API_KEY');
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `${baseUrl}/api/assignments/validate/${authUserId}/${branchId}`,
          { timeout: 5000, headers: { 'x-internal-api-key': apiKey } },
        ),
      );
      return response.data;
    } catch (err) {
      const axiosErr = err as AxiosError;
      // 404 = no assignment found — valid business case
      if (axiosErr.response?.status === 404) {
        return { found: false };
      }
      // Anything else = employee service is unavailable
      throw new ServiceUnavailableException(
        'Employee service is temporarily unavailable. Please try again.',
      );
    }
  }
}
