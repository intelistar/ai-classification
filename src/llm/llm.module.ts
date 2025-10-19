import { Module } from '@nestjs/common';
import { LlmService } from './llm.service';
import { LlmClient } from './llm.client';

@Module({
  providers: [LlmService, LlmClient],
  exports: [LlmService],
})
export class LlmModule {}
