import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { User } from './users/user.entity';

/** Racine de l'API — jalon 1 : comptes et auth. */
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres' as const,
        url:
          process.env.DATABASE_URL ??
          'postgres://ludik:ludik@localhost:5432/ludik',
        // Dev : le schéma suit les entités. Passer à false en production.
        synchronize: true,
        entities: [User],
        logging: false,
      }),
    }),
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}
