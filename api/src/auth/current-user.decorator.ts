import { createParamDecorator, type ExecutionContext } from '@nestjs/common';

/** Extrait le compte identifié par JwtStrategy (req.user). */
export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest().user,
);

export { CurrentUser as currentUser };
