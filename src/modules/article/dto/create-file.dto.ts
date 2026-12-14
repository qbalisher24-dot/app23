import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';
import { CreateArticleDto } from './create-article.dto.js';

export class CreateArticleFileDto extends CreateArticleDto {
  @IsString()
  @ApiProperty({ type: 'string', format: 'binary' })
  backgroundImage!: string;
}
