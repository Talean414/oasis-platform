import { Body, Controller, Post } from '@nestjs/common';

import {
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import { AuthService } from '../services/auth.service';

import { Throttle } from '@nestjs/throttler';
import { Roles } from '../../../common/decorators/roles.decorator';
import { JwtAccessGuard } from '../../../common/guards/jwt-access.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { RefreshTokenDto } from '../dto/refresh-token.dto';

import { BranchRole } from '@oasis/prisma-auth';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @Throttle({
    default: {
      ttl: 60_000,
      limit: 5,
    },
  })
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('refresh')
  async refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshToken(dto.refreshToken);
  }

  @Post('logout')
  @UseGuards(JwtAccessGuard)
  async logout(@Req() req: any) {
    return this.authService.logout(req.user.sessionId);
  }

  @Get('me')
  @UseGuards(JwtAccessGuard)
  getMe(@Req() req: any) {
    return req.user;
  }

  @Get('admin-only')
@UseGuards(JwtAccessGuard, RolesGuard)
@Roles(BranchRole.BRANCH_ADMIN)
adminOnly() {
  return {
    message: 'Authorized admin access',
  };
}
}
