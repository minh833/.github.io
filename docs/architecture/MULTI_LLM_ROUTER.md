# AGI Company OS — Multi-LLM Universal Router & Fallback Cascade

**Version**: 2.6.0-enterprise  
**Protocol Classification**: Universal AI Model Routing & Telemetry Specification  
**Supported Providers**: 14 Commercial & Open-Weight LLM Providers

---

## 1. Universal Provider Integration Catalog

AGI Company OS abstracts all LLM calls through `llm-router-service` (Port 8050), unifying schema validation, token metering, streaming Server-Sent Events (SSE), and function calling across 14 providers:

| Provider | Model ID | Context Window | Input Cost ($/1M) | Output Cost ($/1M) | Avg Latency | Capabilities |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **OpenAI** | `gpt-4o-2026-enterprise` | 128,000 | $2.50 | $10.00 | 380 ms | REASONING, CODING, VISION, FUNCTION_CALLING |
| **OpenAI** | `o1-preview-2026` | 128,000 | $15.00 | $60.00 | 2400 ms | REASONING, CODING, LONG_CONTEXT |
| **Anthropic** | `claude-3-5-sonnet-2026` | 200,000 | $3.00 | $15.00 | 340 ms | REASONING, CODING, VISION, FUNCTION_CALLING |
| **Anthropic** | `claude-3-5-haiku-2026` | 200,000 | $0.80 | $4.00 | 140 ms | CODING, FUNCTION_CALLING, HIGH_SPEED |
| **Google Gemini**| `gemini-1.5-pro-2026` | 2,000,000 | $1.25 | $5.00 | 410 ms | REASONING, CODING, VISION, SPEECH, LONG_CONTEXT |
| **xAI Grok** | `grok-2-enterprise` | 128,000 | $2.00 | $10.00 | 290 ms | REASONING, CODING, FUNCTION_CALLING |
| **DeepSeek** | `deepseek-r1-671b` | 128,000 | $0.55 | $2.19 | 310 ms | REASONING, CODING, FUNCTION_CALLING (Local/Open) |
| **Qwen** | `qwen-2.5-72b-instruct`| 128,000 | $0.60 | $2.40 | 260 ms | CODING, REASONING, FUNCTION_CALLING |
| **Meta Llama** | `llama-3.3-70b-instruct` | 128,000 | $0.70 | $2.80 | 210 ms | CODING, REASONING, FUNCTION_CALLING (Local/Open) |
| **Mistral** | `mistral-large-2` | 128,000 | $2.00 | $6.00 | 320 ms | CODING, REASONING, FUNCTION_CALLING |
| **Perplexity** | `sonar-huge-online` | 128,000 | $1.00 | $5.00 | 450 ms | REASONING, LONG_CONTEXT (Live Web) |
| **Cohere** | `command-r-plus` | 128,000 | $2.50 | $10.00 | 340 ms | REASONING, FUNCTION_CALLING, RAG |
| **Ollama** | `ollama-deepseek-r1-14b` | 64,000 | $0.00 | $0.00 | 120 ms | ON-PREMISE LOCAL INFERENCE |

---

## 2. Mathematical Routing Optimization Modes

The Universal Router evaluates incoming requests against 4 dynamic optimization policies:

```
                      +-----------------------------+
                      |   INCOMING AGENT PROMPT     |
                      +-----------------------------+
                                     |
                                     v
                      +-----------------------------+
                      |   CAPABILITY & TAG FILTER   |
                      |  (Requires Coding / Vision) |
                      +-----------------------------+
                                     |
         +---------------------------+---------------------------+
         |                           |                           |
         v                           v                           v
  [ COST MODE ]               [ LATENCY MODE ]            [ QUALITY MODE ]
  Minimize:                   Minimize:                   Maximize:
  (C_in + C_out)              Latency_avg                 Quality_score
  -> DeepSeek / Ollama        -> Claude Haiku / Llama     -> GPT-4o / Claude 3.5 Sonnet
         \                           |                           /
          +--------------------------+--------------------------+
                                     |
                                     v
                          [ AUTO BALANCED MODE ]
                 Score = (2 * Quality) - (0.5 * Cost_total)
```

1. **COST Mode**: Selects the candidate model with the lowest combined unit price per million tokens (`min(inputCostPer1M + outputCostPer1M)`). When local models are permitted, it routes to `ollama-deepseek-r1-14b` ($0.00 cost).
2. **LATENCY Mode**: Selects the candidate model with the lowest rolling average p50 latency (`min(avgLatencyMs)`), typically `claude-3-5-haiku-2026` (140ms) or `llama-3.3-70b-instruct` (210ms).
3. **QUALITY Mode**: Selects the candidate model with the highest SWE-bench / HumanEval benchmark score (`max(qualityScore)`), typically `o1-preview-2026` (100) or `gpt-4o-2026-enterprise` (99).
4. **AUTO Mode**: Evaluates the Pareto frontier using a composite utility score:  
   $$\text{Utility} = 2 \times \text{QualityScore} - 0.5 \times (\text{Cost}_{\text{in}} + \text{Cost}_{\text{out}})$$

---

## 3. Automated Fallback Cascade & Circuit Breaking

To guarantee **99.99% inference uptime** despite third-party provider outages or rate limits (HTTP 429 / 503):

- **Health Probe Loop**: Every 5 seconds, `fallback-cascade-service` (Port 8052) pings provider health endpoints.
- **Circuit Breaker**: If any provider exceeds a 5% error rate or 5000ms latency threshold over a 60-second window, its status transitions to `DEGRADED` or `OUTAGE`.
- **Instant Fallback Cascade**: If the primary selected model throws an exception, the router catches it within 10ms and immediately routes the identical prompt to the next model in the candidate fallback chain (e.g. `GPT-4o` $\rightarrow$ `Claude 3.5 Sonnet` $\rightarrow$ `DeepSeek-R1`).
