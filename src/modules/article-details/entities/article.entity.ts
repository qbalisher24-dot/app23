import { Column, Entity, ManyToOne, type Relation } from 'typeorm';
import { BaseEntity } from '../../../database/entity/base.entity.js';
import { Article } from '../../article/entities/article.entity.js';

@Entity({ name: 'article_details' })
export class ArticleDetails extends BaseEntity {
  @Column()
  image!: string;

  @Column({ default: 1 })
  sortorder!: number;

  // relations
  @ManyToOne(() => Article, (article) => article.detailImages, {
    onDelete: 'CASCADE',
  })
  article!: Relation<Article>;
}
