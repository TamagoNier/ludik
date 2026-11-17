import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtUser } from '../auth/jwt.strategy';
import { AdminGuard } from './admin.guard';
import { CommunityService } from './community.service';
import type { ReportTarget } from './report.entity';

function parseTarget(type: string): ReportTarget {
  if (type !== 'review' && type !== 'rule') {
    throw new BadRequestException('Type de message inconnu.');
  }
  return type;
}

/** Admin queue: only reported posts, with three outcomes (keep, delete, ban). */
@Controller('admin/moderation')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminModerationController {
  constructor(private readonly community: CommunityService) {}

  @Get()
  queue() {
    return this.community.moderationQueue();
  }

  @Post(':type/:id/dismiss')
  dismiss(@Param('type') type: string, @Param('id') id: string) {
    return this.community.dismiss(parseTarget(type), id);
  }

  @Post(':type/:id/delete')
  remove(@Param('type') type: string, @Param('id') id: string) {
    return this.community.deletePost(parseTarget(type), id);
  }

  @Post(':type/:id/ban')
  ban(
    @CurrentUser() admin: JwtUser,
    @Param('type') type: string,
    @Param('id') id: string,
  ) {
    return this.community.banAuthor(admin.id, parseTarget(type), id);
  }
}
