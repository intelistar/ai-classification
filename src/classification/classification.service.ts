import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { LlmResponseType } from 'src/llm/constants/llm.constants';
import { LlmService } from 'src/llm/llm.service';
import { CLASSIFICATION_PROMPT } from './constants/classification.promt';
import { ClassificationResult } from './interfaces/classification-result.interface';
import { INVALID_JSON } from './constants/error.constants';

@Injectable()
export class ClassificationService {
  constructor(private readonly llmService: LlmService) {}

  async classify(text: string): Promise<ClassificationResult> {
    const response = await this.llmService.generateResponse(
      {
        systemPrompt: CLASSIFICATION_PROMPT,
        prompt: text,
      },
      LlmResponseType.JSON,
    );
    try {
      return JSON.parse(response.content) as ClassificationResult;
    } catch {
      throw new InternalServerErrorException(INVALID_JSON);
    }
  }
}
