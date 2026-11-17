import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GameList } from './game-list.entity';
import { ListsController } from './lists.controller';
import { ListsService } from './lists.service';

@Module({
  imports: [TypeOrmModule.forFeature([GameList])],
  controllers: [ListsController],
  providers: [ListsService],
})
export class ListsModule {}
