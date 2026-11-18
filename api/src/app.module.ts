import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { User } from './users/user.entity';
import { CommunityModule } from './community/community.module';
import { Review } from './community/review.entity';
import { RulePost } from './community/rule-post.entity';
import { Report } from './community/report.entity';
import { ListsModule } from './lists/lists.module';
import { GameList } from './lists/game-list.entity';
import { EventsModule } from './events/events.module';
import { LudikEvent } from './events/event.entity';
import { MetricsModule } from './metrics/metrics.module';
import { Metric } from './metrics/metric.entity';

/** API root: accounts, community posts and moderation, lists, events, metrics. */
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres' as const,
        url:
          process.env.DATABASE_URL ??
          'postgres://ludik:ludik@localhost:5432/ludik',
        // Dev : le schéma suit les entités. Passer à false en production.
        synchronize: true,
        entities: [User, Review, RulePost, Report, GameList, LudikEvent, Metric],
        logging: false,
      }),
    }),
    UsersModule,
    AuthModule,
    CommunityModule,
    ListsModule,
    EventsModule,
    MetricsModule,
  ],
})
export class AppModule {}
