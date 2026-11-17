import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { assertGameId } from '../community/community.service';
import { GameList } from './game-list.entity';

export const DEFAULT_LIST_NAME = 'Favoris';
/** Keeps a single account from filling the table by accident. */
const MAX_LISTS = 30;

export interface PublicList {
  id: string;
  name: string;
  isDefault: boolean;
  gameIds: string[];
}

function toPublic(list: GameList): PublicList {
  return {
    id: list.id,
    name: list.name,
    isDefault: list.isDefault,
    gameIds: list.gameIds,
  };
}

@Injectable()
export class ListsService {
  constructor(
    @InjectRepository(GameList) private readonly lists: Repository<GameList>,
  ) {}

  /** Lists of an account, default first; creates "Favoris" on first call. */
  async listFor(userId: string): Promise<PublicList[]> {
    let rows = await this.lists.find({
      where: { owner: { id: userId } },
      order: { isDefault: 'DESC', createdAt: 'ASC' },
    });
    if (!rows.some((list) => list.isDefault)) {
      try {
        await this.lists.save(
          this.lists.create({
            owner: { id: userId },
            name: DEFAULT_LIST_NAME,
            isDefault: true,
            gameIds: [],
          }),
        );
      } catch {
        // A concurrent request created it first (unique index): reload below.
      }
      rows = await this.lists.find({
        where: { owner: { id: userId } },
        order: { isDefault: 'DESC', createdAt: 'ASC' },
      });
    }
    return rows.map(toPublic);
  }

  private async owned(userId: string, listId: string): Promise<GameList> {
    const list = await this.lists.findOne({
      where: { id: listId, owner: { id: userId } },
    });
    if (!list) throw new NotFoundException('Liste introuvable.');
    return list;
  }

  async create(userId: string, name: string): Promise<PublicList> {
    const count = await this.lists.count({ where: { owner: { id: userId } } });
    if (count >= MAX_LISTS) {
      throw new BadRequestException(`${MAX_LISTS} listes maximum.`);
    }
    const list = this.lists.create({
      owner: { id: userId },
      name: name.trim(),
      isDefault: false,
      gameIds: [],
    });
    return toPublic(await this.lists.save(list));
  }

  async rename(userId: string, listId: string, name: string): Promise<PublicList> {
    const list = await this.owned(userId, listId);
    if (list.isDefault) {
      throw new BadRequestException('La liste Favoris ne peut pas être renommée.');
    }
    list.name = name.trim();
    return toPublic(await this.lists.save(list));
  }

  async remove(userId: string, listId: string): Promise<{ ok: true }> {
    const list = await this.owned(userId, listId);
    if (list.isDefault) {
      throw new BadRequestException('La liste Favoris ne peut pas être supprimée.');
    }
    await this.lists.delete({ id: list.id });
    return { ok: true };
  }

  async addGame(userId: string, listId: string, gameId: string): Promise<PublicList> {
    assertGameId(gameId);
    const list = await this.owned(userId, listId);
    if (!list.gameIds.includes(gameId)) list.gameIds = [...list.gameIds, gameId];
    return toPublic(await this.lists.save(list));
  }

  async removeGame(userId: string, listId: string, gameId: string): Promise<PublicList> {
    const list = await this.owned(userId, listId);
    list.gameIds = list.gameIds.filter((id) => id !== gameId);
    return toPublic(await this.lists.save(list));
  }
}
