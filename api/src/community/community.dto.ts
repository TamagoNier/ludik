import {
  ArrayMaxSize,
  ArrayMinSize,
  IsIn,
  IsInt,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

/** Catalog ids are kebab-case slugs (the catalog lives in the front repo). */
export const GAME_ID_PATTERN = /^[a-z0-9-]{1,80}$/;

export const REPORT_REASON_MIN = 10;

export class CreateReviewDto {
  @IsInt()
  @Min(1)
  @Max(12)
  players!: number;

  @IsIn(['debutants', 'mixtes', 'experts'])
  level!: string;

  @IsInt()
  @Min(5)
  @Max(600)
  duration!: number;

  @IsInt()
  @Min(1)
  @Max(10)
  rating!: number;

  @IsString()
  @MinLength(3, { message: 'L’avis est trop court.' })
  @MaxLength(280, { message: 'L’avis est trop long (280 max).' })
  comment!: string;
}

export class CreateRulePostDto {
  @IsIn(['simplifie', 'coop', 'reequilibre', 'maison'])
  kind!: 'simplifie' | 'coop' | 'reequilibre' | 'maison';

  @IsString()
  @MinLength(3, { message: 'Le titre est trop court.' })
  @MaxLength(60, { message: 'Le titre est trop long (60 max).' })
  title!: string;

  @IsString({ each: true })
  @ArrayMinSize(1)
  @ArrayMaxSize(12)
  @MaxLength(600, { each: true })
  body!: string[];
}

export class CreateReportDto {
  @IsIn(['review', 'rule'])
  targetType!: 'review' | 'rule';

  @IsUUID()
  targetId!: string;

  /** A written reason is required to limit drive-by reports. */
  @IsString()
  @MinLength(REPORT_REASON_MIN, {
    message: `Explique le problème en ${REPORT_REASON_MIN} caractères minimum.`,
  })
  @MaxLength(500, { message: 'Le motif est trop long (500 max).' })
  reason!: string;
}

