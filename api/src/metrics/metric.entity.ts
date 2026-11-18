import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

/** What the POC measures to show the business model working. */
export const METRIC_TYPES = [
  'qr_scan',
  'shop_click',
  'ad_view',
  'ad_click',
  'sponsor_view',
  'sponsor_click',
  'premium_start',
  'premium_cancel',
] as const;

export type MetricType = (typeof METRIC_TYPES)[number];

/** One measured action. Ids refer to the front's local data (games, shops, ads). */
@Entity('metrics')
@Index(['type', 'createdAt'])
export class Metric {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'text' })
  type!: MetricType;

  @Column({ type: 'text', name: 'game_id', nullable: true })
  gameId!: string | null;

  @Column({ type: 'text', name: 'shop_id', nullable: true })
  shopId!: string | null;

  @Column({ type: 'text', name: 'ad_id', nullable: true })
  adId!: string | null;

  @ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true })
  user!: User | null;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt!: Date;
}
