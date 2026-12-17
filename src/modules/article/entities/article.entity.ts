import { Column, Entity, ManyToOne, OneToMany, type Relation } from 'typeorm';
import { BaseEntity } from '../../../database/entity/base.entity.js';
import { Auth } from '../../auth/entities/auth.entity.js';
import { Tag } from '../../tag/entities/tag.entity.js';
import { ArticleDetails } from '../../article-details/entities/article.entity.js';

@Entity({ name: 'article' })
export class Article extends BaseEntity {
  @Column()
  title!: string;

  @Column()
  content!: string;

  @Column({ nullable: true })
  backgroundImage?: string;

  // relations
  @ManyToOne(() => Auth, (auth) => auth.articles, { onDelete: 'CASCADE' })
  author!: Relation<Auth>;

  @ManyToOne(() => Tag, (tag) => tag.article, { onDelete: 'CASCADE' })
  tag!: Relation<Tag>;

  @OneToMany(() => ArticleDetails, (articleDetails) => articleDetails.article)
  detailImages?: Relation<ArticleDetails[]>;
}
