import { IsIn, IsOptional, IsString, Matches } from 'class-validator';
import { METRIC_TYPES, type MetricType } from './metric.entity';

/** Premium events are recorded by the server only, never sent by the client. */
const CLIENT_TYPES = METRIC_TYPES.filter((type) => !type.startsWith('premium_'));

const ID = /^[a-z0-9-]{1,60}$/;

export class TrackMetricDto {
  @IsIn(CLIENT_TYPES, { message: 'Type de mesure inconnu.' })
  type!: MetricType;

  @IsOptional()
  @IsString()
  @Matches(ID)
  gameId?: string;

  @IsOptional()
  @IsString()
  @Matches(ID)
  shopId?: string;

  @IsOptional()
  @IsString()
  @Matches(ID)
  adId?: string;
}
