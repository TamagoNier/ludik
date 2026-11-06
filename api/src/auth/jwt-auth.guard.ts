import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/** Garde par défaut : l'entête Authorization: Bearer <access token> est requis. */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
