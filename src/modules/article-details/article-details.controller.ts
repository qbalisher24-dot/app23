import {
  Controller,
  Post,
  Body,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
  Req,
} from '@nestjs/common';
import { ArticleDetailsService } from './article-details.service.js';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiInternalServerErrorResponse,
} from '@nestjs/swagger';
import { RolesGuard } from '../../common/guard/roles.guard.js';
import { UserRole } from '../../shared/enums/user.enum.js';
import { Roles } from '../../common/decorators/role.decorator.js';
import { AuthGuards } from '../../common/guard/auth.guard.js';
import { CreateArticleDetailsDto } from './dto/create-file.dto.js';
import { diskStorage } from 'multer';
import { FilesInterceptor } from '@nestjs/platform-express';
import path from 'path';

@Controller('article_details')
@ApiBearerAuth('JWT-auth')
@ApiInternalServerErrorResponse({ description: 'Internal server error' })
export class ArticleDetailsController {
  constructor(private readonly articleDetailsService: ArticleDetailsService) {}

  @Post()
  @UseGuards(AuthGuards, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.USER)
  @ApiBody({ type: CreateArticleDetailsDto })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FilesInterceptor('images', 10, {
      storage: diskStorage({
        destination: path.join(process.cwd(), 'uploads'),
        filename: (req, file, cb) => {
          const uniqueSuffix = file.fieldname + Date.now();
          const ext = path.extname(file.originalname);
          cb(null, `${uniqueSuffix}${ext}`);
        },
      }),
    }),
  )
  create(
    @Body() createArticleDetailsDto: CreateArticleDetailsDto,
    @UploadedFiles() files: Express.Multer.File[],
    @Req() req: any,
  ) {
    console.log(files);
    return this.articleDetailsService.create(
      createArticleDetailsDto,
      files,
      req,
    );
  }
}
