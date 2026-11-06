import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

/** Représentation publique d'un compte : jamais de hash sortie de l'API. */
export interface PublicUser {
  id: string;
  email: string;
  pseudo: string;
  role: 'member' | 'admin';
  createdAt: Date;
}

export function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    email: user.email,
    pseudo: user.pseudo,
    role: user.role,
    createdAt: user.createdAt,
  };
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

  findByEmail(email: string): Promise<User | null> {
    return this.users.findOne({ where: { email: email.toLowerCase() } });
  }

  findById(id: string): Promise<User | null> {
    return this.users.findOne({ where: { id } });
  }

  async create(
    email: string,
    passwordHash: string,
    pseudo: string,
  ): Promise<User> {
    const user = this.users.create({
      email: email.toLowerCase(),
      passwordHash,
      pseudo,
    });
    return this.users.save(user);
  }
}
