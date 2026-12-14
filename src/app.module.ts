import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module.js';
import { ArticleModule } from './modules/article/article.module.js';
import { Auth } from './modules/auth/entities/auth.entity.js';
import { Article } from './modules/article/entities/article.entity.js';
import { TagModule } from './modules/tag/tag.module.js';
import { Tag } from './modules/tag/entities/tag.entity.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        username: 'postgres',
        host: 'localhost',
        port: 5432,
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [Auth, Article, Tag],
        synchronize: true
      }),
    }),
    AuthModule,
    ArticleModule,
    TagModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
