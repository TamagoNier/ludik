import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from '../users/users.module';
import { AdminGuard } from '../community/admin.guard';
import { LudikEvent } from './event.entity';
import { AdminEventsController, EventsController } from './events.controller';
import { EventsService } from './events.service';

@Module({
  imports: [TypeOrmModule.forFeature([LudikEvent]), UsersModule],
  controllers: [EventsController, AdminEventsController],
  providers: [EventsService, AdminGuard],
})
export class EventsModule {}
