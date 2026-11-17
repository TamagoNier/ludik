import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThanOrEqual, Repository } from 'typeorm';
import { LudikEvent } from './event.entity';
import { CreateEventDto } from './events.dto';

export interface PublicEvent {
  id: string;
  title: string;
  description: string;
  startsAt: Date;
  location: string;
}

function toPublic(event: LudikEvent): PublicEvent {
  return {
    id: event.id,
    title: event.title,
    description: event.description,
    startsAt: event.startsAt,
    location: event.location,
  };
}

/** Events stay listed until the end of their day. */
function startOfToday(): Date {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
}

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(LudikEvent) private readonly events: Repository<LudikEvent>,
  ) {}

  async upcoming(): Promise<PublicEvent[]> {
    const rows = await this.events.find({
      where: { startsAt: MoreThanOrEqual(startOfToday()) },
      order: { startsAt: 'ASC' },
    });
    return rows.map(toPublic);
  }

  /** Admin view: past events too, most recent first. */
  async all(): Promise<PublicEvent[]> {
    const rows = await this.events.find({ order: { startsAt: 'DESC' } });
    return rows.map(toPublic);
  }

  async create(adminId: string, dto: CreateEventDto): Promise<PublicEvent> {
    const event = this.events.create({
      title: dto.title.trim(),
      description: (dto.description ?? '').trim(),
      startsAt: new Date(dto.startsAt),
      location: dto.location.trim(),
      createdBy: { id: adminId },
    });
    return toPublic(await this.events.save(event));
  }

  async remove(id: string): Promise<{ ok: true }> {
    const result = await this.events.delete({ id });
    if (!result.affected) throw new NotFoundException('Événement introuvable.');
    return { ok: true };
  }
}
