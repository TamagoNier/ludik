import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  HttpCode,
  NotFoundException,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtUser } from '../auth/jwt.strategy';
import { AdminGuard } from '../community/admin.guard';
import { UsersService, toPublicUser, type PublicUser } from '../users/users.service';
import { TrackMetricDto } from './metrics.dto';
import { MetricsService } from './metrics.service';

/** Public: a QR code is scanned before any sign-in. */
@Controller('metrics')
export class MetricsController {
  constructor(private readonly metrics: MetricsService) {}

  @Post()
  @HttpCode(204)
  async track(@Body() dto: TrackMetricDto): Promise<void> {
    await this.metrics.track(dto);
  }
}

@Controller('admin/metrics')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminMetricsController {
  constructor(private readonly metrics: MetricsService) {}

  @Get('summary')
  summary(@Query('days', new DefaultValuePipe(30), ParseIntPipe) days: number) {
    return this.metrics.summary(Math.min(Math.max(days, 1), 365));
  }
}

/** Simulated subscription (POC): no payment, the plan just switches. */
@Controller('me/premium')
@UseGuards(JwtAuthGuard)
export class PremiumController {
  constructor(
    private readonly users: UsersService,
    private readonly metrics: MetricsService,
  ) {}

  @Post()
  start(@CurrentUser() user: JwtUser): Promise<PublicUser> {
    return this.switchPlan(user.id, 'premium');
  }

  @Delete()
  cancel(@CurrentUser() user: JwtUser): Promise<PublicUser> {
    return this.switchPlan(user.id, 'free');
  }

  private async switchPlan(userId: string, plan: 'free' | 'premium'): Promise<PublicUser> {
    const current = await this.users.findById(userId);
    if (!current) throw new NotFoundException('Compte introuvable.');
    if (current.plan === plan) return toPublicUser(current);
    const updated = await this.users.setPlan(userId, plan);
    if (!updated) throw new NotFoundException('Compte introuvable.');
    await this.metrics.track(
      { type: plan === 'premium' ? 'premium_start' : 'premium_cancel' },
      userId,
    );
    return toPublicUser(updated);
  }
}
