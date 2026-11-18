import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { Metric, METRIC_TYPES, type MetricType } from './metric.entity';
import type { TrackMetricDto } from './metrics.dto';

export interface ClickStats {
  id: string;
  views: number;
  clicks: number;
}

export interface MetricsSummary {
  days: number;
  totals: Record<MetricType, number>;
  premiumSubscribers: number;
  /** Per shop: QR scans ("views") and clicks from game pages. */
  shops: ClickStats[];
  sponsored: ClickStats[];
  ads: ClickStats[];
}

interface GroupRow {
  type: MetricType;
  key: string | null;
  count: string;
}

/** Folds (type, key, count) rows into per-key view/click counters. */
function fold(rows: GroupRow[], viewType: MetricType, clickType: MetricType): ClickStats[] {
  const byId = new Map<string, ClickStats>();
  for (const row of rows) {
    if (!row.key || (row.type !== viewType && row.type !== clickType)) continue;
    const stats = byId.get(row.key) ?? { id: row.key, views: 0, clicks: 0 };
    if (row.type === viewType) stats.views += Number(row.count);
    else stats.clicks += Number(row.count);
    byId.set(row.key, stats);
  }
  return [...byId.values()].sort((a, b) => b.views + b.clicks - (a.views + a.clicks));
}

@Injectable()
export class MetricsService {
  constructor(
    @InjectRepository(Metric) private readonly metrics: Repository<Metric>,
    private readonly users: UsersService,
  ) {}

  async track(dto: TrackMetricDto | { type: MetricType }, userId?: string): Promise<void> {
    const values = dto as TrackMetricDto;
    await this.metrics.insert({
      type: values.type,
      gameId: values.gameId ?? null,
      shopId: values.shopId ?? null,
      adId: values.adId ?? null,
      user: userId ? { id: userId } : null,
    });
  }

  async summary(days: number): Promise<MetricsSummary> {
    const since = new Date(Date.now() - days * 24 * 3600 * 1000);
    const grouped = (column: 'game_id' | 'shop_id' | 'ad_id') =>
      this.metrics
        .createQueryBuilder('m')
        .select('m.type', 'type')
        .addSelect(`m.${column}`, 'key')
        .addSelect('COUNT(*)', 'count')
        .where('m.created_at >= :since', { since })
        .groupBy('m.type')
        .addGroupBy(`m.${column}`)
        .getRawMany<GroupRow>();

    const [byShop, byGame, byAd, premiumSubscribers] = await Promise.all([
      grouped('shop_id'),
      grouped('game_id'),
      grouped('ad_id'),
      this.users.countPremium(),
    ]);

    const totals = Object.fromEntries(METRIC_TYPES.map((type) => [type, 0])) as Record<
      MetricType,
      number
    >;
    // Every row has exactly one grouping column; the shop grouping covers all rows once.
    for (const row of byShop) totals[row.type] += Number(row.count);

    return {
      days,
      totals,
      premiumSubscribers,
      shops: fold(byShop, 'qr_scan', 'shop_click'),
      sponsored: fold(byGame, 'sponsor_view', 'sponsor_click'),
      ads: fold(byAd, 'ad_view', 'ad_click'),
    };
  }
}
