import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateArticleDto } from './dto/create-article.dto.js';
import { UpdateArticleDto } from './dto/update-article.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Article } from './entities/article.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class ArticleService {
  constructor(
    @InjectRepository(Article) private articleRepo: Repository<Article>,
  ) {}

  async create(
    createArticleDto: CreateArticleDto,
    file: Express.Multer.File,
    req: any,
  ): Promise<CreateArticleDto> {
    const article = this.articleRepo.create({ ...createArticleDto });

    article.backgroundImage = 'http://localhost:4001/uploads/' + file.filename;
    article.author = req['user'].id;

    return await this.articleRepo.save(article);
  }

  async findAll(): Promise<CreateArticleDto[]> {
    return await this.articleRepo.find({
      relations: {
        detailImages: true,
      },
    });
  }

  async findOne(id: number): Promise<CreateArticleDto | string> {
    const article = await this.articleRepo.findOne({ where: { id } });

    if (!article) throw new NotFoundException('Article topilmadi');
    return article;
  }

  async update(id: number, updateArticleDto: UpdateArticleDto) {
    const article = await this.articleRepo.findOne({ where: { id } });

    if (!article) throw new NotFoundException('Article topilmadi');
    return await this.articleRepo.update(article.id, updateArticleDto);
  }

  async remove(id: number) {
    const article = await this.articleRepo.findOne({ where: { id } });

    if (!article) throw new NotFoundException('Article topilmadi');
    return await this.articleRepo.delete(article.id);
  }
}
