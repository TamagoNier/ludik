import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { UsersModule } from '../users/users.module';
import { AdminGuard } from './admin.guard';
import { AdminModerationController } from './admin.controller';
import { CommunityController } from './community.controller';
import { CommunityService } from './community.service';
import { Report } from './report.entity';
import { Review } from './review.entity';
import { RulePost } from './rule-post.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Review, RulePost, Report, User]), UsersModule],
  controllers: [CommunityController, AdminModerationController],
  providers: [CommunityService, AdminGuard],
  exports: [AdminGuard],
})
export class CommunityModule {}
