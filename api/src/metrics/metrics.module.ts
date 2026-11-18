import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { AdminGuard } from '../community/admin.guard';
import { Metric } from './metric.entity';
import { AdminMetricsController, MetricsController, PremiumController } from './metrics.controller';
import { MetricsService } from './metrics.service';

/** Business-model demo: measurements, simulated premium, admin revenue summary. */
@Module({
  imports: [TypeOrmModule.forFeature([Metric]), UsersModule],
  controllers: [MetricsController, AdminMetricsController, PremiumController],
  providers: [MetricsService, AdminGuard],
})
export class MetricsModule {}
