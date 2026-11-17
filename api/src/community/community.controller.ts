import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtUser } from '../auth/jwt.strategy';
import { CommunityService } from './community.service';
import { CreateReportDto, CreateReviewDto, CreateRulePostDto } from './community.dto';

/** Reviews and community rules are published at once; moderation happens on report. */
@Controller()
export class CommunityController {
  constructor(private readonly community: CommunityService) {}

  @Get('games/:gameId/reviews')
  listReviews(@Param('gameId') gameId: string) {
    return this.community.listReviews(gameId);
  }

  @Post('games/:gameId/reviews')
  @UseGuards(JwtAuthGuard)
  createReview(
    @CurrentUser() user: JwtUser,
    @Param('gameId') gameId: string,
    @Body() dto: CreateReviewDto,
  ) {
    return this.community.createReview(user.id, gameId, dto);
  }

  @Get('games/:gameId/rules')
  listRules(@Param('gameId') gameId: string) {
    return this.community.listRules(gameId);
  }

  @Post('games/:gameId/rules')
  @UseGuards(JwtAuthGuard)
  createRule(
    @CurrentUser() user: JwtUser,
    @Param('gameId') gameId: string,
    @Body() dto: CreateRulePostDto,
  ) {
    return this.community.createRule(user.id, gameId, dto);
  }

  @Post('reports')
  @UseGuards(JwtAuthGuard)
  report(@CurrentUser() user: JwtUser, @Body() dto: CreateReportDto) {
    return this.community.report(user.id, dto);
  }
}
