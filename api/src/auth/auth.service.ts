import {
  ConflictException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService, toPublicUser, type PublicUser } from '../users/users.service';
import { LoginDto, PASSWORD_MIN, RegisterDto } from './dto/auth.dto';

/** Charge utile d'un jeton : identifiant de compte, plus rien d'autre. */
interface TokenPayload {
  sub: string;
}

export interface AuthPayload {
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthPayload> {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Un compte existe déjà avec cet email.');
    }
    if (dto.password.length < PASSWORD_MIN) {
      throw new UnauthorizedException('Mot de passe trop court.');
    }
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.usersService.create(
      dto.email,
      passwordHash,
      dto.pseudo.trim(),
    );
    return this.issueTokens(user);
  }

  async login(dto: LoginDto): Promise<AuthPayload> {
    const user = await this.usersService.findByEmail(dto.email);
    // Message volontairement identique en cas d'email ou de mot de passe faux.
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Email ou mot de passe incorrect.');
    }
    if (user.banned) {
      throw new ForbiddenException('Ce compte a été suspendu par la modération.');
    }
    return this.issueTokens(user);
  }

  /** Échange un refresh valide contre une nouvelle paire de jetons. */
  async refresh(refreshToken: string): Promise<AuthPayload> {
    let payload: TokenPayload;
    try {
      payload = this.jwtService.verify<TokenPayload>(refreshToken, {
        secret: this.refreshSecret(),
      });
    } catch {
      throw new UnauthorizedException('Session expirée, reconnecte-toi.');
    }
    const user = await this.usersService.findById(payload.sub);
    if (!user || user.banned) {
      throw new UnauthorizedException('Session expirée, reconnecte-toi.');
    }
    return this.issueTokens(user);
  }

  private async issueTokens(user: {
    id: string;
    email: string;
    pseudo: string;
    role: string;
    createdAt: Date;
  }): Promise<AuthPayload> {
    const payload: TokenPayload = { sub: user.id };
    const secret = this.signSecret();
    return {
      user: {
        id: user.id,
        email: user.email,
        pseudo: user.pseudo,
        role: user.role as 'member' | 'admin',
        createdAt: user.createdAt,
      },
      accessToken: await this.jwtService.signAsync(payload, {
        secret,
        expiresIn: `${this.accessMinutes()}m`,
      }),
      refreshToken: await this.jwtService.signAsync(payload, {
        secret: this.refreshSecret(),
        expiresIn: `${this.refreshDays()}d`,
      }),
    };
  }

  private signSecret(): string {
    return process.env.JWT_SECRET ?? 'dev-secret';
  }

  private accessMinutes(): number {
    return Number(process.env.JWT_ACCESS_MINUTES ?? 15);
  }

  private refreshDays(): number {
    return Number(process.env.JWT_REFRESH_DAYS ?? 7);
  }

  /** Secret distinct : un access volé ne passe pas la route refresh, et inversement. */
  private refreshSecret(): string {
    return `${process.env.JWT_SECRET ?? 'dev-secret'}-refresh`;
  }
}

export { toPublicUser };
