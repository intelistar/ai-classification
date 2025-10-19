import { Body, Controller, Post } from '@nestjs/common';
import { ClassificationService } from './classification.service';

@Controller()
export class ClassificationController {
  constructor(private readonly classificationService: ClassificationService) {}

  @Post('classify')
  async classify(@Body('text') text: string) {
    const response = await this.classificationService.classify(text);
    return response;
  }
}
