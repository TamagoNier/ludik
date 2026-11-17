import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { Review } from './review.entity';
import { RulePost } from './rule-post.entity';
import { Report, type ReportTarget } from './report.entity';
import {
  CreateReportDto,
  CreateReviewDto,
  CreateRulePostDto,
  GAME_ID_PATTERN,
  REPORT_REASON_MIN,
} from './community.dto';

/** Public shape of a post author: pseudo only, never the email. */
export interface PublicAuthor {
  id: string;
  pseudo: string;
}

export interface PublicReview {
  id: string;
  gameId: string;
  config: { players: number; level: string; duration: number };
  rating: number;
  comment: string;
  author: PublicAuthor;
  createdAt: Date;
}

export interface PublicRulePost {
  id: string;
  gameId: string;
  kind: RulePost['kind'];
  title: string;
  body: string[];
  author: PublicAuthor;
  createdAt: Date;
}

/** A reported post with every open report on it, for the admin queue. */
export interface ModerationItem {
  targetType: ReportTarget;
  targetId: string;
  gameId: string;
  post: PublicReview | PublicRulePost;
  reports: Array<{ id: string; reason: string; reporter: PublicAuthor; createdAt: Date }>;
}

function toAuthor(user: User): PublicAuthor {
  return { id: user.id, pseudo: user.pseudo };
}

export function toPublicReview(review: Review): PublicReview {
  return {
    id: review.id,
    gameId: review.gameId,
    config: {
      players: review.players,
      level: review.level,
      duration: review.duration,
    },
    rating: review.rating,
    comment: review.comment,
    author: toAuthor(review.author),
    createdAt: review.createdAt,
  };
}

export function toPublicRulePost(rule: RulePost): PublicRulePost {
  return {
    id: rule.id,
    gameId: rule.gameId,
    kind: rule.kind,
    title: rule.title,
    body: rule.body,
    author: toAuthor(rule.author),
    createdAt: rule.createdAt,
  };
}

export function assertGameId(gameId: string): void {
  if (!GAME_ID_PATTERN.test(gameId)) {
    throw new BadRequestException('Identifiant de jeu invalide.');
  }
}

@Injectable()
export class CommunityService {
  constructor(
    @InjectRepository(Review) private readonly reviews: Repository<Review>,
    @InjectRepository(RulePost) private readonly rules: Repository<RulePost>,
    @InjectRepository(Report) private readonly reports: Repository<Report>,
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

  /** Loads the caller and refuses banned accounts. */
  private async activeUser(userId: string): Promise<User> {
    const user = await this.users.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('Compte introuvable.');
    if (user.banned) {
      throw new ForbiddenException('Ce compte a été suspendu par la modération.');
    }
    return user;
  }

  async listReviews(gameId: string): Promise<PublicReview[]> {
    assertGameId(gameId);
    const rows = await this.reviews.find({
      where: { gameId },
      order: { createdAt: 'DESC' },
    });
    return rows.map(toPublicReview);
  }

  async createReview(
    userId: string,
    gameId: string,
    dto: CreateReviewDto,
  ): Promise<PublicReview> {
    assertGameId(gameId);
    const author = await this.activeUser(userId);
    const review = this.reviews.create({
      gameId,
      author,
      players: dto.players,
      level: dto.level,
      duration: dto.duration,
      rating: dto.rating,
      comment: dto.comment.trim(),
    });
    return toPublicReview(await this.reviews.save(review));
  }

  async listRules(gameId: string): Promise<PublicRulePost[]> {
    assertGameId(gameId);
    const rows = await this.rules.find({
      where: { gameId },
      order: { createdAt: 'DESC' },
    });
    return rows.map(toPublicRulePost);
  }

  async createRule(
    userId: string,
    gameId: string,
    dto: CreateRulePostDto,
  ): Promise<PublicRulePost> {
    assertGameId(gameId);
    const author = await this.activeUser(userId);
    const body = dto.body.map((line) => line.trim()).filter(Boolean);
    if (body.length === 0) throw new BadRequestException('Le texte est vide.');
    const rule = this.rules.create({
      gameId,
      author,
      kind: dto.kind,
      title: dto.title.trim(),
      body,
    });
    return toPublicRulePost(await this.rules.save(rule));
  }

  /** Any member can flag a post once; a repeat flag updates the reason. */
  async report(userId: string, dto: CreateReportDto): Promise<{ ok: true }> {
    const reporter = await this.activeUser(userId);
    const target =
      dto.targetType === 'review'
        ? await this.reviews.findOne({ where: { id: dto.targetId } })
        : await this.rules.findOne({ where: { id: dto.targetId } });
    if (!target) throw new NotFoundException('Ce message n’existe plus.');
    if (target.author.id === reporter.id) {
      throw new BadRequestException('Tu ne peux pas signaler ton propre message.');
    }
    const existing = await this.reports.findOne({
      where: {
        targetType: dto.targetType,
        targetId: dto.targetId,
        reporter: { id: reporter.id },
        status: 'open',
      },
    });
    const reason = dto.reason.trim();
    if (reason.length < REPORT_REASON_MIN) {
      throw new BadRequestException(
        `Explique le problème en ${REPORT_REASON_MIN} caractères minimum.`,
      );
    }
    if (existing) {
      existing.reason = reason;
      await this.reports.save(existing);
    } else {
      await this.reports.save(
        this.reports.create({
          targetType: dto.targetType,
          targetId: dto.targetId,
          reporter,
          reason,
        }),
      );
    }
    return { ok: true };
  }

  /** Open reports grouped by post, oldest report first. */
  async moderationQueue(): Promise<ModerationItem[]> {
    const open = await this.reports.find({
      where: { status: 'open' },
      order: { createdAt: 'ASC' },
    });
    const reviewIds = open.filter((r) => r.targetType === 'review').map((r) => r.targetId);
    const ruleIds = open.filter((r) => r.targetType === 'rule').map((r) => r.targetId);
    const [reviewRows, ruleRows] = await Promise.all([
      reviewIds.length ? this.reviews.find({ where: { id: In(reviewIds) } }) : [],
      ruleIds.length ? this.rules.find({ where: { id: In(ruleIds) } }) : [],
    ]);
    const posts = new Map<string, PublicReview | PublicRulePost>();
    for (const row of reviewRows) posts.set(`review:${row.id}`, toPublicReview(row));
    for (const row of ruleRows) posts.set(`rule:${row.id}`, toPublicRulePost(row));

    const items = new Map<string, ModerationItem>();
    for (const report of open) {
      const key = `${report.targetType}:${report.targetId}`;
      const post = posts.get(key);
      if (!post) continue;
      const item = items.get(key) ?? {
        targetType: report.targetType,
        targetId: report.targetId,
        gameId: post.gameId,
        post,
        reports: [],
      };
      item.reports.push({
        id: report.id,
        reason: report.reason,
        reporter: toAuthor(report.reporter),
        createdAt: report.createdAt,
      });
      items.set(key, item);
    }
    return [...items.values()];
  }

  private async resolveReports(targetType: ReportTarget, targetId: string): Promise<void> {
    await this.reports.update({ targetType, targetId, status: 'open' }, { status: 'resolved' });
  }

  /** Keeps the post and closes its reports. */
  async dismiss(targetType: ReportTarget, targetId: string): Promise<{ ok: true }> {
    await this.resolveReports(targetType, targetId);
    return { ok: true };
  }

  private async findPost(
    targetType: ReportTarget,
    targetId: string,
  ): Promise<Review | RulePost> {
    const post =
      targetType === 'review'
        ? await this.reviews.findOne({ where: { id: targetId } })
        : await this.rules.findOne({ where: { id: targetId } });
    if (!post) throw new NotFoundException('Ce message n’existe plus.');
    return post;
  }

  /** Deletes the post and closes its reports. */
  async deletePost(targetType: ReportTarget, targetId: string): Promise<{ ok: true }> {
    const post = await this.findPost(targetType, targetId);
    if (targetType === 'review') await this.reviews.delete({ id: post.id });
    else await this.rules.delete({ id: post.id });
    await this.resolveReports(targetType, targetId);
    return { ok: true };
  }

  /**
   * Bans the author of a post: the account can no longer sign in nor post,
   * and every post it wrote is removed along with the reports on them.
   */
  async banAuthor(
    adminId: string,
    targetType: ReportTarget,
    targetId: string,
  ): Promise<{ ok: true }> {
    const post = await this.findPost(targetType, targetId);
    const author = post.author;
    if (author.id === adminId) {
      throw new BadRequestException('Tu ne peux pas te bannir toi-même.');
    }
    if (author.role === 'admin') {
      throw new BadRequestException('Un admin ne peut pas être banni ici.');
    }
    const [authorReviews, authorRules] = await Promise.all([
      this.reviews.find({ where: { author: { id: author.id } } }),
      this.rules.find({ where: { author: { id: author.id } } }),
    ]);
    const reviewIds = authorReviews.map((r) => r.id);
    const ruleIds = authorRules.map((r) => r.id);
    if (reviewIds.length) {
      await this.reports.update(
        { targetType: 'review', targetId: In(reviewIds), status: 'open' },
        { status: 'resolved' },
      );
      await this.reviews.delete({ id: In(reviewIds) });
    }
    if (ruleIds.length) {
      await this.reports.update(
        { targetType: 'rule', targetId: In(ruleIds), status: 'open' },
        { status: 'resolved' },
      );
      await this.rules.delete({ id: In(ruleIds) });
    }
    await this.users.update({ id: author.id }, { banned: true });
    return { ok: true };
  }
}
