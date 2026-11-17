import { IsDateString, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @MinLength(3, { message: 'Le titre est trop court.' })
  @MaxLength(80, { message: 'Le titre est trop long (80 max).' })
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(400, { message: 'La description est trop longue (400 max).' })
  description?: string;

  @IsDateString({}, { message: 'La date est invalide.' })
  startsAt!: string;

  @IsString()
  @MinLength(2, { message: 'Indique un lieu.' })
  @MaxLength(120, { message: 'Le lieu est trop long (120 max).' })
  location!: string;
}
