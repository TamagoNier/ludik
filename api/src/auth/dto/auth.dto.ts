import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

/** Mot de passe minimum 10 caractères (règle produit — jalon comptes). */
export const PASSWORD_MIN = 10;

export class RegisterDto {
  @IsEmail({}, { message: "L'adresse email n'est pas valide." })
  email!: string;

  @IsString()
  @MinLength(PASSWORD_MIN, {
    message: `Le mot de passe doit contenir au moins ${PASSWORD_MIN} caractères.`,
  })
  @MaxLength(72, { message: 'Le mot de passe est trop long (72 max).' })
  password!: string;

  @IsString()
  @MinLength(2, { message: 'Le pseudo doit contenir au moins 2 caractères.' })
  @MaxLength(30, { message: 'Le pseudo est trop long (30 max).' })
  pseudo!: string;
}

export class LoginDto {
  @IsEmail({}, { message: "L'adresse email n'est pas valide." })
  email!: string;

  @IsString()
  @MinLength(1, { message: 'Le mot de passe est requis.' })
  password!: string;
}

export class RefreshDto {
  @IsString()
  @MinLength(1, { message: 'Le jeton de rafraîchissement est requis.' })
  refreshToken!: string;
}
