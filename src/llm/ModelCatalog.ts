import { AIModelSpecification } from '../types/llm';

export const AI_MODEL_CATALOG: AIModelSpecification[] = [
  // OpenAI Models
  {
    id: 'gpt-4o-2026-enterprise',
    provider: 'OpenAI',
    displayName: 'GPT-4o Enterprise Flagship (128k)',
    contextWindow: 128000,
    maxOutputTokens: 16384,
    inputCostPer1M: 2.50,
    outputCostPer1M: 10.00,
    avgLatencyMs: 380,
    qualityScore: 99,
    capabilities: ['REASONING', 'CODING', 'VISION', 'FUNCTION_CALLING', 'JSON_MODE', 'TOOL_CALLING'],
    isAvailable: true,
    isLocal: false,
    priorityOrder: 1
  },
  {
    id: 'o1-preview-2026',
    provider: 'OpenAI',
    displayName: 'OpenAI o1 Reasoning Model',
    contextWindow: 128000,
    maxOutputTokens: 32768,
    inputCostPer1M: 15.00,
    outputCostPer1M: 60.00,
    avgLatencyMs: 2400,
    qualityScore: 100,
    capabilities: ['REASONING', 'CODING', 'LONG_CONTEXT'],
    isAvailable: true,
    isLocal: false,
    priorityOrder: 2
  },

  // Anthropic Models
  {
    id: 'claude-3-5-sonnet-2026',
    provider: 'Anthropic',
    displayName: 'Claude 3.5 Sonnet Enterprise (200k)',
    contextWindow: 200000,
    maxOutputTokens: 8192,
    inputCostPer1M: 3.00,
    outputCostPer1M: 15.00,
    avgLatencyMs: 340,
    qualityScore: 99,
    capabilities: ['REASONING', 'CODING', 'VISION', 'FUNCTION_CALLING', 'JSON_MODE', 'LONG_CONTEXT', 'TOOL_CALLING'],
    isAvailable: true,
    isLocal: false,
    priorityOrder: 1
  },
  {
    id: 'claude-3-5-haiku-2026',
    provider: 'Anthropic',
    displayName: 'Claude 3.5 Haiku High-Speed',
    contextWindow: 200000,
    maxOutputTokens: 8192,
    inputCostPer1M: 0.80,
    outputCostPer1M: 4.00,
    avgLatencyMs: 140,
    qualityScore: 94,
    capabilities: ['CODING', 'FUNCTION_CALLING', 'JSON_MODE', 'LONG_CONTEXT'],
    isAvailable: true,
    isLocal: false,
    priorityOrder: 3
  },

  // Google Gemini Models
  {
    id: 'gemini-1.5-pro-2026',
    provider: 'Google Gemini',
    displayName: 'Gemini 1.5 Pro (2M Long Context)',
    contextWindow: 2000000,
    maxOutputTokens: 8192,
    inputCostPer1M: 1.25,
    outputCostPer1M: 5.00,
    avgLatencyMs: 410,
    qualityScore: 98,
    capabilities: ['REASONING', 'CODING', 'VISION', 'SPEECH', 'LONG_CONTEXT', 'FUNCTION_CALLING'],
    isAvailable: true,
    isLocal: false,
    priorityOrder: 2
  },

  // xAI Grok Models
  {
    id: 'grok-2-enterprise',
    provider: 'xAI Grok',
    displayName: 'xAI Grok-2 Realtime Reasoning',
    contextWindow: 128000,
    maxOutputTokens: 8192,
    inputCostPer1M: 2.00,
    outputCostPer1M: 10.00,
    avgLatencyMs: 290,
    qualityScore: 97,
    capabilities: ['REASONING', 'CODING', 'FUNCTION_CALLING', 'JSON_MODE'],
    isAvailable: true,
    isLocal: false,
    priorityOrder: 2
  },

  // DeepSeek Models
  {
    id: 'deepseek-r1-671b',
    provider: 'DeepSeek',
    displayName: 'DeepSeek-R1 (Open-Weight Reasoning)',
    contextWindow: 128000,
    maxOutputTokens: 16384,
    inputCostPer1M: 0.55,
    outputCostPer1M: 2.19,
    avgLatencyMs: 310,
    qualityScore: 99,
    capabilities: ['REASONING', 'CODING', 'FUNCTION_CALLING', 'JSON_MODE'],
    isAvailable: true,
    isLocal: true,
    priorityOrder: 1
  },

  // Qwen Models
  {
    id: 'qwen-2.5-72b-instruct',
    provider: 'Qwen',
    displayName: 'Qwen 2.5 72B Enterprise Coder',
    contextWindow: 128000,
    maxOutputTokens: 8192,
    inputCostPer1M: 0.60,
    outputCostPer1M: 2.40,
    avgLatencyMs: 260,
    qualityScore: 96,
    capabilities: ['CODING', 'REASONING', 'FUNCTION_CALLING'],
    isAvailable: true,
    isLocal: true,
    priorityOrder: 2
  },

  // Mistral & Meta Llama
  {
    id: 'mistral-large-2',
    provider: 'Mistral',
    displayName: 'Mistral Large 2 Enterprise',
    contextWindow: 128000,
    maxOutputTokens: 8192,
    inputCostPer1M: 2.00,
    outputCostPer1M: 6.00,
    avgLatencyMs: 320,
    qualityScore: 96,
    capabilities: ['CODING', 'REASONING', 'FUNCTION_CALLING'],
    isAvailable: true,
    isLocal: false,
    priorityOrder: 3
  },
  {
    id: 'llama-3.3-70b-instruct',
    provider: 'Meta Llama',
    displayName: 'Meta Llama 3.3 70B Enterprise',
    contextWindow: 128000,
    maxOutputTokens: 8192,
    inputCostPer1M: 0.70,
    outputCostPer1M: 2.80,
    avgLatencyMs: 210,
    qualityScore: 97,
    capabilities: ['CODING', 'REASONING', 'FUNCTION_CALLING', 'JSON_MODE'],
    isAvailable: true,
    isLocal: true,
    priorityOrder: 1
  },

  // Perplexity & Cohere
  {
    id: 'sonar-huge-online',
    provider: 'Perplexity',
    displayName: 'Perplexity Sonar Online Search Engine',
    contextWindow: 128000,
    maxOutputTokens: 4096,
    inputCostPer1M: 1.00,
    outputCostPer1M: 5.00,
    avgLatencyMs: 450,
    qualityScore: 95,
    capabilities: ['REASONING', 'LONG_CONTEXT'],
    isAvailable: true,
    isLocal: false,
    priorityOrder: 3
  },
  {
    id: 'command-r-plus',
    provider: 'Cohere',
    displayName: 'Cohere Command R+ RAG Enterprise',
    contextWindow: 128000,
    maxOutputTokens: 4096,
    inputCostPer1M: 2.50,
    outputCostPer1M: 10.00,
    avgLatencyMs: 340,
    qualityScore: 96,
    capabilities: ['REASONING', 'FUNCTION_CALLING', 'TOOL_CALLING'],
    isAvailable: true,
    isLocal: false,
    priorityOrder: 3
  },

  // Ollama & Local Models
  {
    id: 'ollama-deepseek-r1-14b',
    provider: 'Ollama',
    displayName: 'Ollama Local DeepSeek-R1 (14B Quantized)',
    contextWindow: 64000,
    maxOutputTokens: 4096,
    inputCostPer1M: 0.00,
    outputCostPer1M: 0.00,
    avgLatencyMs: 120,
    qualityScore: 93,
    capabilities: ['CODING', 'REASONING', 'JSON_MODE'],
    isAvailable: true,
    isLocal: true,
    priorityOrder: 1
  }
];

export const getModelById = (id: string): AIModelSpecification | undefined => {
  return AI_MODEL_CATALOG.find(m => m.id === id);
};
