import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

/** Rôles d'un compte : membre (défaut) ou admin (modération). */
export type UserRole = 'member' | 'admin';

/** Subscription plan. POC: premium is simulated, no payment is taken. */
export type UserPlan = 'free' | 'premium';

/** Compte Ludik : email unique + pseudonyme communautaire (charte : Violet). */
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'text', unique: true })
  email!: string;

  @Column({ type: 'text', name: 'password_hash' })
  passwordHash!: string;

  /** Pseudo affiché sur les variantes et avis de la communauté. */
  @Column({ type: 'text', name: 'pseudo' })
  pseudo!: string;

  @Column({ type: 'text', default: 'member' })
  role!: UserRole;

  /** Set by moderation: a banned account can neither sign in nor post. */
  @Column({ type: 'boolean', default: false })
  banned!: boolean;

  @Column({ type: 'text', default: 'free' })
  plan!: UserPlan;

  @Column({ type: 'timestamptz', name: 'premium_since', nullable: true })
  premiumSince!: Date | null;

  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt!: Date;
}
