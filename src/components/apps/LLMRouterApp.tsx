import React, { useState } from 'react';
import { MultiLLMRouter } from '../../llm/MultiLLMRouter';
import { AI_MODEL_CATALOG } from '../../llm/ModelCatalog';
import { RouterRoutingDecision } from '../../types/llm';
import { Badge } from '../common/Badge';
import { OsIcon } from '../common/Icons';

export const LLMRouterApp: React.FC = () => {
  const [prompt, setPrompt] = useState('Write a high-concurrency Go microservice using Kafka consumer groups and Protocol Buffers.');
  const [mode, setMode] = useState<'AUTO' | 'COST' | 'LATENCY' | 'QUALITY'>('AUTO');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [preferLocal, setPreferLocal] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [resultText, setResultText] = useState<string | null>(null);
  const [latestDecision, setLatestDecision] = useState<RouterRoutingDecision | null>(null);
  const [history, setHistory] = useState<RouterRoutingDecision[]>([]);

  const router = new MultiLLMRouter();

  const handleRunRouter = async () => {
    setIsExecuting(true);
    setResultText(null);
    setTimeout(async () => {
      const res = await router.routeAndExecute('agent-cto-01', prompt, mode, simulateFailure);
      setResultText(res.text);
      setLatestDecision(res.decision);
      setHistory(prev => [res.decision, ...prev]);
      setIsExecuting(false);
    }, 450);
  };

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Controls Header */}
      <div className="p-6 border-b border-os-border bg-os-slate/80 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Multi-LLM Universal Router & Model Benchmark Hub
            </h2>
            <p className="text-xs text-gray-400">
              Supporting OpenAI, Anthropic Claude, Google Gemini, xAI Grok, Perplexity, DeepSeek, Qwen, Mistral, Meta Llama, Cohere & Ollama
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="emerald" size="md">14 Models Online</Badge>
            <Badge variant="blue" size="md">Local & Cloud Routing</Badge>
          </div>
        </div>

        {/* Router Mode Selector & Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-os-border">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Router Optimization Mode:</span>
            {(['AUTO', 'COST', 'LATENCY', 'QUALITY'] as const).map(m => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  mode === m ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-800 text-gray-400 hover:text-gray-200'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={preferLocal}
                onChange={e => setPreferLocal(e.target.checked)}
                className="rounded bg-gray-900 border-gray-700 text-blue-600"
              />
              <span className="text-gray-300">Prefer On-Premise Local Models (Ollama/vLLM)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={simulateFailure}
                onChange={e => setSimulateFailure(e.target.checked)}
                className="rounded bg-gray-900 border-gray-700 text-amber-500"
              />
              <span className="text-amber-400">Simulate Primary Provider Timeout (Test Fallback Cascade)</span>
            </label>
          </div>
        </div>
      </div>

      {/* Split Work Area: Left Prompt & Result, Right Catalog & Decision History */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Interactive Execution Panel */}
        <div className="flex-1 flex flex-col overflow-y-auto p-6 border-r border-os-border space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block">
              Test Agent Inference Prompt
            </label>
            <textarea
              rows={4}
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-xs text-gray-200 font-mono focus:outline-none focus:border-blue-500"
            />
            <div className="flex justify-end">
              <button
                onClick={handleRunRouter}
                disabled={isExecuting}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-semibold shadow-lg transition-all ${
                  isExecuting
                    ? 'bg-amber-600/50 text-amber-200 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30'
                }`}
              >
                <OsIcon name="llm-router" size={16} />
                {isExecuting ? 'ROUTING PROMPT...' : 'EXECUTE VIA ROUTER'}
              </button>
            </div>
          </div>

          {/* Decision Explanation Box */}
          {latestDecision && (
            <div className="p-5 rounded-xl bg-os-card border border-os-border space-y-3 font-mono">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Router Decision Summary</span>
                <Badge variant={latestDecision.success ? 'emerald' : 'rose'}>
                  {latestDecision.selectedModel.provider}
                </Badge>
              </div>

              <div className="text-xs text-gray-300 leading-relaxed">
                {latestDecision.routingReason}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-os-border text-xs">
                <div>
                  <span className="text-gray-500 block">Selected Model</span>
                  <span className="text-blue-400 font-bold">{latestDecision.selectedModel.displayName}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Execution Latency</span>
                  <span className="text-emerald-400 font-bold">{latestDecision.latencyMs}ms</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Transaction Cost</span>
                  <span className="text-amber-400 font-bold">${latestDecision.executedCostUsd}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Fallback Cascade</span>
                  <span className="text-purple-300 font-bold">
                    {latestDecision.fallbackChain.map(m => m.displayName.split(' ')[0]).join(' → ')}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Output Simulation */}
          {resultText && (
            <div className="p-5 rounded-xl bg-gray-950 border border-gray-800 space-y-2 font-mono text-xs">
              <span className="text-gray-500 uppercase font-semibold text-[10px] tracking-wider block">
                Model Output Payload
              </span>
              <pre className="text-gray-200 whitespace-pre-wrap leading-relaxed">{resultText}</pre>
            </div>
          )}

          {/* Active Provider Status Table */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">Supported Provider Capabilities & Pricing Table</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-400 uppercase tracking-wider">
                    <th className="py-2 px-2">Provider & Model</th>
                    <th className="py-2 px-2">Context</th>
                    <th className="py-2 px-2">Cost (In / Out per 1M)</th>
                    <th className="py-2 px-2">Avg Latency</th>
                    <th className="py-2 px-2">Score</th>
                    <th className="py-2 px-2">Local / Cloud</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {AI_MODEL_CATALOG.map(model => (
                    <tr key={model.id} className="hover:bg-os-hover/50 transition-colors">
                      <td className="py-2 px-2 font-semibold text-white">{model.displayName}</td>
                      <td className="py-2 px-2 text-blue-300">{(model.contextWindow / 1000).toFixed(0)}k</td>
                      <td className="py-2 px-2 text-gray-300">
                        ${model.inputCostPer1M} / ${model.outputCostPer1M}
                      </td>
                      <td className="py-2 px-2 text-emerald-400">{model.avgLatencyMs}ms</td>
                      <td className="py-2 px-2 font-bold text-amber-400">{model.qualityScore}</td>
                      <td className="py-2 px-2">
                        <Badge variant={model.isLocal ? 'purple' : 'blue'} size="sm">
                          {model.isLocal ? 'ON-PREM LOCAL' : 'CLOUD API'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Decision History Stream */}
        <div className="w-80 bg-os-card flex flex-col h-full overflow-hidden">
          <div className="p-4 border-b border-os-border bg-os-slate/40">
            <h3 className="font-semibold text-white text-xs uppercase tracking-wider">Routing Telemetry Stream</h3>
            <p className="text-[11px] text-gray-400 mt-0.5">Historical routing decisions & fallbacks</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-xs">
            {history.length === 0 ? (
              <p className="text-gray-600 text-center py-8 italic">No router executions yet. Click "EXECUTE VIA ROUTER" to record routing telemetry...</p>
            ) : (
              history.map((dec, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-gray-900 border border-gray-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-blue-400">{dec.selectedModel.provider}</span>
                    <span className="text-gray-500">{new Date(dec.timestamp).toLocaleTimeString()}</span>
                  </div>
                  <div className="text-[11px] text-gray-300 truncate">{dec.selectedModel.displayName}</div>
                  <div className="flex items-center justify-between text-[10px] text-gray-500 pt-1 border-t border-gray-800">
                    <span>Mode: {dec.optimizationMode}</span>
                    <span className="text-emerald-400">{dec.latencyMs}ms</span>
                    <span className="text-amber-400">${dec.executedCostUsd}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
