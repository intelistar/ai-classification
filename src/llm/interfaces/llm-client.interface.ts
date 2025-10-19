import { ChatCompletionMessageParam } from 'openai/resources/index';
import { LlmResponseType } from '../constants/llm.constants';

export interface LlmClientInterface {
  messages: ChatCompletionMessageParam[];
  model?: string;
  maxTokens?: number;
  responseFormat?: LlmResponseType;
}
