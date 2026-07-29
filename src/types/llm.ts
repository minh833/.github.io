export type AIProviderName =
  | 'OpenAI'
  | 'Anthropic'
  | 'Google Gemini'
  | 'xAI Grok'
  | 'Perplexity'
  | 'DeepSeek'
  | 'Mistral'
  | 'Meta Llama'
  | 'Qwen'
  | 'Cohere'
  | 'OpenRouter'
  | 'Ollama'
  | 'Local LLM'
  | 'Custom API';

export type ModelCapability =
  | 'REASONING'
  | 'CODING'
  | 'VISION'
  | 'FUNCTION_CALLING'
  | 'JSON_MODE'
  | 'SPEECH'
  | 'EMBEDDINGS'
  | 'LONG_CONTEXT'
  | 'TOOL_CALLING';

export interface AIModelSpecification {
  id: string;
  provider: AIProviderName;
  displayName: string;
  contextWindow: number; // e.g., 128000
  maxOutputTokens: number;
  inputCostPer1M: number; // USD per 1M tokens
  outputCostPer1M: number; // USD per 1M tokens
  avgLatencyMs: number;
  qualityScore: number; // 1 - 100 benchmark score
  capabilities: ModelCapability[];
  isAvailable: boolean;
  isLocal: boolean;
  priorityOrder: number;
}

export interface RouterRoutingDecision {
  requestId: string;
  timestamp: string;
  agentId: string;
  promptTokens: number;
  selectedModel: AIModelSpecification;
  fallbackChain: AIModelSpecification[];
  routingReason: string;
  optimizationMode: 'COST' | 'LATENCY' | 'QUALITY' | 'AUTO';
  executedCostUsd: number;
  latencyMs: number;
  success: boolean;
}

export interface ProviderHealthStatus {
  provider: AIProviderName;
  uptimePercentage: number;
  currentLatencyMs: number;
  errorRatePercentage: number;
  activeModelsCount: number;
  status: 'HEALTHY' | 'DEGRADED' | 'OUTAGE';
}
