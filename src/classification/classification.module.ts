import { Module } from '@nestjs/common';
import { ClassificationService } from './classification.service';
import { ClassificationController } from './classification.controller';
import { LlmModule } from 'src/llm/llm.module';

@Module({
  imports: [LlmModule],
  providers: [ClassificationService],
  controllers: [ClassificationController],
})
export class ClassificationModule {}
