import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClassificationModule } from './classification/classification.module';
import { LlmModule } from './llm/llm.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    LlmModule,
    ClassificationModule,
  ],
})
export class AppModule {}
