import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtUser } from '../auth/jwt.strategy';
import { AdminGuard } from '../community/admin.guard';
import { CreateEventDto } from './events.dto';
import { EventsService } from './events.service';

/** Upcoming events, public: the home page shows them without an account. */
@Controller('events')
export class EventsController {
  constructor(private readonly events: EventsService) {}

  @Get()
  upcoming() {
    return this.events.upcoming();
  }
}

/** Admins post and remove event cards. */
@Controller('admin/events')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminEventsController {
  constructor(private readonly events: EventsService) {}

  @Get()
  all() {
    return this.events.all();
  }

  @Post()
  create(@CurrentUser() admin: JwtUser, @Body() dto: CreateEventDto) {
    return this.events.create(admin.id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.events.remove(id);
  }
}
