import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { LlmResponseType, MessageRole } from './constants/llm.constants';
import { LlmClient } from './llm.client';
import { ChatCompletionMessageParam } from 'openai/resources/index';
import { LlmResponse } from './interfaces/llm-response.interface';
import {
  LLM_EMPTY_RESPONSE,
  LLM_ERROR_RESPONSE,
} from './constants/error.constants';
import { ChatRequest } from './interfaces/chat-request.interface';

@Injectable()
export class LlmService {
  constructor(private readonly llmClient: LlmClient) {}

  async generateResponse(
    request: ChatRequest,
    responseFormat: LlmResponseType = LlmResponseType.JSON,
  ): Promise<LlmResponse> {
    const messages = this.buildMessages(request);

    try {
      const res = await this.llmClient.generateResponse({
        messages,
        model: request.model,
        responseFormat,
      });

      const content = res?.choices?.[0]?.message?.content;
      if (!content) {
        throw new InternalServerErrorException(LLM_EMPTY_RESPONSE);
      }

      return { content };
    } catch {
      throw new InternalServerErrorException(LLM_ERROR_RESPONSE);
    }
  }

  private buildMessages(request: ChatRequest): ChatCompletionMessageParam[] {
    const messages: ChatCompletionMessageParam[] = [];

    if (request.systemPrompt?.trim()) {
      messages.push({
        role: MessageRole.SYSTEM,
        content: request.systemPrompt.trim(),
      });
    }

    messages.push({
      role: MessageRole.USER,
      content: request.prompt.trim(),
    });

    return messages;
  }
}
