import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

/**
 * A personal list of games. Every account gets one default list,
 * "Favoris", and can create as many custom lists as it wants.
 */
@Entity('game_lists')
// One default list per account, even under concurrent first loads.
@Index('uq_game_lists_default', ['owner'], { unique: true, where: '"is_default" = true' })
export class GameList {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  owner!: User;

  @Column({ type: 'text' })
  name!: string;

  /** The default list cannot be renamed nor deleted. */
  @Column({ type: 'boolean', name: 'is_default', default: false })
  isDefault!: boolean;

  /** Catalog ids, in the order they were added. */
  @Column({ type: 'jsonb', name: 'game_ids', default: () => "'[]'" })
  gameIds!: string[];

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt!: Date;
}
