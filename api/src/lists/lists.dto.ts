import { IsString, MaxLength, MinLength } from 'class-validator';

export class ListNameDto {
  @IsString()
  @MinLength(1, { message: 'Donne un nom à ta liste.' })
  @MaxLength(40, { message: 'Le nom est trop long (40 max).' })
  name!: string;
}
