import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

export type ReportTarget = 'review' | 'rule';
export type ReportStatus = 'open' | 'resolved';

/**
 * A member flagging a published post. Only reported posts reach the admin
 * queue: content is published first and moderated on report.
 */
@Entity('reports')
@Index(['targetType', 'targetId'])
export class Report {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'text', name: 'target_type' })
  targetType!: ReportTarget;

  @Column({ type: 'uuid', name: 'target_id' })
  targetId!: string;

  @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  reporter!: User;

  @Column({ type: 'text', default: '' })
  reason!: string;

  @Column({ type: 'text', default: 'open' })
  status!: ReportStatus;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt!: Date;
}
