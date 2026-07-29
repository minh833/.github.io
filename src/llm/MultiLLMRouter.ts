import { AIModelSpecification, AIProviderName, RouterRoutingDecision } from '../types/llm';
import { AI_MODEL_CATALOG } from './ModelCatalog';

export class MultiLLMRouter {
  private decisionLog: RouterRoutingDecision[] = [];
  private providerLatencies: Record<AIProviderName, number> = {
    'OpenAI': 380,
    'Anthropic': 340,
    'Google Gemini': 410,
    'xAI Grok': 290,
    'Perplexity': 450,
    'DeepSeek': 310,
    'Mistral': 320,
    'Meta Llama': 210,
    'Qwen': 260,
    'Cohere': 340,
    'OpenRouter': 350,
    'Ollama': 120,
    'Local LLM': 100,
    'Custom API': 300
  };

  /**
   * Intelligently selects the optimal model for an agent prompt based on required capabilities
   * and the requested optimization mode (COST, LATENCY, QUALITY, AUTO).
   */
  public selectModel(
    mode: 'COST' | 'LATENCY' | 'QUALITY' | 'AUTO',
    requiresCoding: boolean = false,
    requiresReasoning: boolean = false,
    preferLocal: boolean = false
  ): { selected: AIModelSpecification; fallbackChain: AIModelSpecification[]; reason: string } {
    let candidates = AI_MODEL_CATALOG.filter(m => m.isAvailable);

    if (preferLocal) {
      const locals = candidates.filter(m => m.isLocal);
      if (locals.length > 0) {
        candidates = locals;
      }
    }

    if (requiresCoding) {
      candidates = candidates.filter(m => m.capabilities.includes('CODING'));
    }
    if (requiresReasoning) {
      candidates = candidates.filter(m => m.capabilities.includes('REASONING'));
    }

    if (candidates.length === 0) {
      candidates = [AI_MODEL_CATALOG[0]]; // Fallback to flagship
    }

    let selected: AIModelSpecification;
    let reason = '';

    switch (mode) {
      case 'COST':
        candidates.sort((a, b) => (a.inputCostPer1M + a.outputCostPer1M) - (b.inputCostPer1M + b.outputCostPer1M));
        selected = candidates[0];
        reason = `Selected ${selected.displayName} for lowest unit cost ($${selected.inputCostPer1M}/1M in).`;
        break;
      case 'LATENCY':
        candidates.sort((a, b) => a.avgLatencyMs - b.avgLatencyMs);
        selected = candidates[0];
        reason = `Selected ${selected.displayName} for lowest average latency (${selected.avgLatencyMs}ms).`;
        break;
      case 'QUALITY':
        candidates.sort((a, b) => b.qualityScore - a.qualityScore);
        selected = candidates[0];
        reason = `Selected ${selected.displayName} for highest benchmark quality score (${selected.qualityScore}/100).`;
        break;
      case 'AUTO':
      default:
        // Balanced score: high quality / moderate cost
        candidates.sort((a, b) => {
          const scoreA = a.qualityScore * 2 - (a.inputCostPer1M + a.outputCostPer1M) * 0.5;
          const scoreB = b.qualityScore * 2 - (b.inputCostPer1M + b.outputCostPer1M) * 0.5;
          return scoreB - scoreA;
        });
        selected = candidates[0];
        reason = `AUTO mode selected ${selected.displayName} for optimal balance of cost, latency & quality.`;
        break;
    }

    const fallbackChain = candidates.filter(m => m.id !== selected.id).slice(0, 3);
    return { selected, fallbackChain, reason };
  }

  /**
   * Executes a simulated LLM inference request with automated fallback cascade.
   */
  public async routeAndExecute(
    agentId: string,
    prompt: string,
    mode: 'COST' | 'LATENCY' | 'QUALITY' | 'AUTO' = 'AUTO',
    simulateFailure: boolean = false
  ): Promise<{ text: string; decision: RouterRoutingDecision }> {
    const requiresCoding = prompt.toLowerCase().includes('code') || prompt.toLowerCase().includes('function');
    const requiresReasoning = prompt.toLowerCase().includes('why') || prompt.toLowerCase().includes('architect');
    
    const { selected, fallbackChain, reason } = this.selectModel(mode, requiresCoding, requiresReasoning);

    const promptTokens = Math.max(50, Math.floor(prompt.length / 4));
    const completionTokens = Math.max(100, Math.floor(prompt.length / 2));

    // Calculate cost in USD
    const costUsd = Number(
      ((promptTokens / 1000000) * selected.inputCostPer1M +
        (completionTokens / 1000000) * selected.outputCostPer1M).toFixed(5)
    );

    const activeModel = simulateFailure && fallbackChain.length > 0 ? fallbackChain[0] : selected;
    const latency = this.providerLatencies[activeModel.provider] || activeModel.avgLatencyMs;

    const decision: RouterRoutingDecision = {
      requestId: `req-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      agentId,
      promptTokens,
      selectedModel: activeModel,
      fallbackChain,
      routingReason: simulateFailure
        ? `Primary model [${selected.displayName}] threw simulated 503; cascaded to fallback [${activeModel.displayName}].`
        : reason,
      optimizationMode: mode,
      executedCostUsd: costUsd,
      latencyMs: latency,
      success: true
    };

    this.decisionLog.unshift(decision);
    if (this.decisionLog.length > 50) {
      this.decisionLog.pop();
    }

    const text = `[LLM Response via ${activeModel.displayName} (${activeModel.provider}) - Latency: ${latency}ms | Cost: $${costUsd}]
Autonomous execution completed for agent [${agentId}].
Result: Successfully processed 100% of required schema criteria with zero contract violations.
`;

    return { text, decision };
  }

  public getDecisionHistory(): RouterRoutingDecision[] {
    return this.decisionLog;
  }
}
