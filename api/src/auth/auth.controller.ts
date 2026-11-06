import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { type JwtUser } from './jwt.strategy';
import { LoginDto, RefreshDto, RegisterDto } from './dto/auth.dto';
import { UsersService, toPublicUser } from '../users/users.service';
import { CurrentUser } from './current-user.decorator';
import type { PublicUser } from '../users/users.service';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly usersService: UsersService,
  ) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('refresh')
  refresh(@Body() dto: RefreshDto) {
    return this.authService.refresh(dto.refreshToken);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async me(@CurrentUser() user: JwtUser): Promise<PublicUser | null> {
    const found = await this.usersService.findById(user.id);
    return found ? toPublicUser(found) : null;
  }
}
