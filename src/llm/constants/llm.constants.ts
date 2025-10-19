export const DEFAULT_GEMINI_MODEL = 'gemini-2.0-flash-lite';
export const DEFAULT_MAX_TOKENS = 500;

export enum LlmResponseType {
  TEXT = 'text',
  JSON = 'json_object',
}

export enum MessageRole {
  USER = 'user',
  SYSTEM = 'system',
}
