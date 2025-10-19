import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { LlmClientInterface } from './interfaces/llm-client.interface';
import {
  DEFAULT_GEMINI_MODEL,
  DEFAULT_MAX_TOKENS,
  LlmResponseType,
} from './constants/llm.constants';

@Injectable()
export class LlmClient {
  private readonly client: OpenAI;

  constructor(private readonly configService: ConfigService) {
    this.client = new OpenAI({
      apiKey: this.configService.get<string>('GEMINI_API_KEY'),
      baseURL: this.configService.get<string>('GEMINI_BASE_URL'),
    });
  }

  async generateResponse({
    messages,
    model,
    maxTokens = DEFAULT_MAX_TOKENS,
    responseFormat = LlmResponseType.TEXT,
  }: LlmClientInterface) {
    const response = await this.client.chat.completions.create({
      model:
        model ??
        this.configService.get<string>('GEMINI_MODEL', DEFAULT_GEMINI_MODEL),
      messages,
      max_tokens: maxTokens,
      response_format: { type: responseFormat },
    });
    return response;
  }
}
