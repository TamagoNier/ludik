import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

export type RulePostKind = 'simplifie' | 'coop' | 'reequilibre' | 'maison';

/** A community rule: a short version or a variant of a game, credited to its author. */
@Entity('rule_posts')
export class RulePost {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column({ type: 'text', name: 'game_id' })
  gameId!: string;

  @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  author!: User;

  @Column({ type: 'text' })
  kind!: RulePostKind;

  @Column({ type: 'text' })
  title!: string;

  /** Numbered steps for a short version, a single paragraph for a variant. */
  @Column({ type: 'jsonb' })
  body!: string[];

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt!: Date;
}
