import { BadRequestException, Controller, Delete, Param, Post, Query, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import 'multer';
import { ProductMediaService } from '../services/product-media.service';

@Controller('products/:id/images')
export class ProductMediaController {
  constructor(private readonly media: ProductMediaService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024, files: 1 } }))
  upload(@Param('id') productId: string, @UploadedFile() file: Express.Multer.File, @Query('replaceImageId') replaceImageId?: string) {
    if (!file) throw new BadRequestException('Image file is required');
    return this.media.upload(productId, file, replaceImageId);
  }

  @Delete(':imageId')
  delete(@Param('id') productId: string, @Param('imageId') imageId: string) {
    return this.media.delete(productId, imageId);
  }
}
