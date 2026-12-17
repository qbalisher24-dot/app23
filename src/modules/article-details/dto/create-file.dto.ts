import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsArray, IsNumber } from 'class-validator';

export class CreateArticleDetailsDto {
  @IsArray()
  @ApiProperty({
    type: 'array',
    items: { type: 'string', format: 'binary' },
  })
  images!: any;

  @IsNumber()
  @ApiProperty({ default: 1 })
  @Transform((val) => Number(val.value))
  article!: number;
}
