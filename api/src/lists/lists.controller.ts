import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import type { JwtUser } from '../auth/jwt.strategy';
import { ListNameDto } from './lists.dto';
import { ListsService } from './lists.service';

/** Personal lists of the signed-in account. */
@Controller('lists')
@UseGuards(JwtAuthGuard)
export class ListsController {
  constructor(private readonly lists: ListsService) {}

  @Get()
  mine(@CurrentUser() user: JwtUser) {
    return this.lists.listFor(user.id);
  }

  @Post()
  create(@CurrentUser() user: JwtUser, @Body() dto: ListNameDto) {
    return this.lists.create(user.id, dto.name);
  }

  @Patch(':id')
  rename(
    @CurrentUser() user: JwtUser,
    @Param('id') id: string,
    @Body() dto: ListNameDto,
  ) {
    return this.lists.rename(user.id, id, dto.name);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtUser, @Param('id') id: string) {
    return this.lists.remove(user.id, id);
  }

  @Put(':id/games/:gameId')
  addGame(
    @CurrentUser() user: JwtUser,
    @Param('id') id: string,
    @Param('gameId') gameId: string,
  ) {
    return this.lists.addGame(user.id, id, gameId);
  }

  @Delete(':id/games/:gameId')
  removeGame(
    @CurrentUser() user: JwtUser,
    @Param('id') id: string,
    @Param('gameId') gameId: string,
  ) {
    return this.lists.removeGame(user.id, id, gameId);
  }
}
