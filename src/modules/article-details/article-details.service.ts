import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateArticleDetailsDto } from './dto/create-file.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { ArticleDetails } from './entities/article.entity.js';
import { Repository } from 'typeorm';
import { Article } from '../article/entities/article.entity.js';

@Injectable()
export class ArticleDetailsService {
  constructor(
    @InjectRepository(ArticleDetails)
    private articleDetailsRepo: Repository<ArticleDetails>,
    @InjectRepository(Article)
    private articleRepo: Repository<Article>,
  ) {}

  async create(
    createArticleDetailsDto: CreateArticleDetailsDto,
    files: Express.Multer.File[],
    req: any,
  ) {
    const foundArticle = await this.articleRepo.findOne({
      where: { id: createArticleDetailsDto.article },
      relations: {
        detailImages: true,
      },
    });

    if (!foundArticle) throw new NotFoundException('Article topilmadi');

    let sortorder: number = foundArticle.detailImages?.length || 0;

    files.map(async (item) => {
      sortorder++;
      const result = this.articleDetailsRepo.create({
        image: 'http://localhost:4001/uploads/' + item.filename,
        article: { id: createArticleDetailsDto.article },
        sortorder,
      });

      await this.articleDetailsRepo.save(result);
    });

    return await this.articleDetailsRepo.find({
      where: { article: { id: foundArticle.id } },
    });
  }
}
