import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsString } from "class-validator";
import { Tag } from "../../tag/entities/tag.entity.js";
import { Transform } from "class-transformer";

export class CreateArticleDto {
  @IsString()
  @ApiProperty({ default: "Dasturlash bo'yicha" })
  title!: string;

  @IsString()
  @ApiProperty({ default: "Biror mavzu" })
  content!: string;

  @IsNumber()
  @ApiProperty({ default: 1 })
  @Transform((element) => Number(element.value))
  tag!: Tag;
}
