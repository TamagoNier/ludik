import {
  ForbiddenException,
  Injectable,
  type CanActivate,
  type ExecutionContext,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import type { JwtUser } from '../auth/jwt.strategy';

/** Runs after JwtAuthGuard: the role is read from the database, not the token. */
@Injectable()
export class AdminGuard implements CanActivate {
  constructor(private readonly usersService: UsersService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const jwtUser = context.switchToHttp().getRequest().user as JwtUser | undefined;
    if (!jwtUser) return false;
    const user = await this.usersService.findById(jwtUser.id);
    if (!user || user.role !== 'admin' || user.banned) {
      throw new ForbiddenException('Réservé aux admins.');
    }
    return true;
  }
}
