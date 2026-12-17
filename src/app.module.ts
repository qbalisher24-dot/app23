import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module.js';
import { ArticleModule } from './modules/article/article.module.js';
import { Auth } from './modules/auth/entities/auth.entity.js';
import { Article } from './modules/article/entities/article.entity.js';
import { TagModule } from './modules/tag/tag.module.js';
import { ArticleDetailsModule } from './modules/article-details/article-details.module.js';
import { Tag } from './modules/tag/entities/tag.entity.js';
import { ArticleDetails } from './modules/article-details/entities/article.entity.js';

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
        entities: [Auth, Article, Tag, ArticleDetails],
        synchronize: true
      }),
    }),
    AuthModule,
    ArticleModule,
    TagModule,
    ArticleDetailsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
