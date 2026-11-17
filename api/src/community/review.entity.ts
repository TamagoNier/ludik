import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

/** A player's review of a game, anchored on the group setup of the play. */
@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column({ type: 'text', name: 'game_id' })
  gameId!: string;

  @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  author!: User;

  @Column({ type: 'int' })
  players!: number;

  @Column({ type: 'text' })
  level!: string;

  @Column({ type: 'int' })
  duration!: number;

  @Column({ type: 'int' })
  rating!: number;

  @Column({ type: 'text' })
  comment!: string;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt!: Date;
}
