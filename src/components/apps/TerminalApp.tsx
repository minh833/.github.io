import React, { useState, useRef, useEffect } from 'react';
import { TerminalHistoryItem } from '../../types/os';
import { AGENT_REGISTRY } from '../../data/agents';
import { MICROSERVICE_REGISTRY } from '../../data/microservices';

export const TerminalApp: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalHistoryItem[]>([
    {
      id: 'init-1',
      command: 'agi-os --version',
      output: 'AGI Company OS v2.6.0-enterprise (Production Sandbox Environment)',
      timestamp: new Date().toLocaleTimeString(),
      status: 'info'
    },
    {
      id: 'init-2',
      command: 'swarm status',
      output: `Active Swarm Nodes: ${AGENT_REGISTRY.length} Autonomous Agents | Leader: CEO Aurelia Vance | Raft Quorum: HEALTHY`,
      timestamp: new Date().toLocaleTimeString(),
      status: 'success'
    }
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;

    let output = '';
    let status: TerminalHistoryItem['status'] = 'info';

    const lower = cmd.toLowerCase();

    if (lower === 'help') {
      output = `Available Enterprise CLI Commands:
  swarm status      — Display active agent swarm status and Raft consensus leader
  agents list       — List summary of all ${AGENT_REGISTRY.length} autonomous AI agents
  services status   — Check liveness and latency of all ${MICROSERVICE_REGISTRY.length} microservices
  k8s get pods      — List Kubernetes microservice pods across all 14 layers
  router benchmark  — Run latency & cost benchmark on 14 multi-LLM providers
  memory stats      — Inspect Milvus vector database and Neo4j knowledge graph counts
  clear             — Clear terminal screen buffer`;
    } else if (lower === 'clear') {
      setHistory([]);
      setInput('');
      return;
    } else if (lower === 'swarm status') {
      output = `Active Agents: ${AGENT_REGISTRY.length} | Raft Leader: agent-ceo-01 (Aurelia Vance)
Swarm Health: HEALTHY (99.6% Task Success Rate | 0.04% Error Rate)
Queue Depth: 14 Active Tasks | Worker Load: 78.4% GPU Cluster Utilization`;
      status = 'success';
    } else if (lower === 'agents list') {
      output = AGENT_REGISTRY.slice(0, 8)
        .map(a => `[${a.id}] ${a.name} - ${a.title} ($${a.hourlyCost}/hr | ${a.metrics.successRate}% Success)`)
        .join('\n') + `\n... and ${AGENT_REGISTRY.length - 8} more specialized agents.`;
      status = 'info';
    } else if (lower === 'services status') {
      output = `MICROSERVICE CLUSTER HEALTH (${MICROSERVICE_REGISTRY.length} / ${MICROSERVICE_REGISTRY.length} ONLINE)
- Identity & Auth: 7/7 pods ONLINE (Avg latency: 12ms)
- Gateway & Routing: 7/7 pods ONLINE (Avg latency: 8ms)
- Workflow & Orchestration: 8/8 pods ONLINE (Avg latency: 18ms)
- Multi-LLM Router: 10/10 pods ONLINE (Avg latency: 145ms)
- Memory & RAG: 8/8 pods ONLINE (Avg latency: 9ms)`;
      status = 'success';
    } else if (lower === 'k8s get pods') {
      output = `NAMESPACE       NAME                              READY   STATUS    RESTARTS   AGE
agi-enterprise  identity-service-deployment-8f4d  3/3     Running   0          14d
agi-enterprise  api-gateway-deployment-7b2c       10/10   Running   0          14d
agi-enterprise  swarm-orchestrator-749d           10/10   Running   0          14d
agi-enterprise  llm-router-service-58f1           10/10   Running   0          14d
agi-enterprise  vector-db-service-28c9            4/4     Running   0          14d`;
      status = 'info';
    } else if (lower === 'router benchmark') {
      output = `BENCHMARKING 14 MULTI-LLM PROVIDERS...
- OpenAI GPT-4o Enterprise: 380ms | Score: 99/100
- Anthropic Claude 3.5 Sonnet: 340ms | Score: 99/100
- Google Gemini 1.5 Pro: 410ms | Score: 98/100
- DeepSeek-R1 (Local On-Prem): 310ms | Score: 99/100
- Ollama Local DeepSeek-R1 14B: 120ms | Score: 93/100`;
      status = 'success';
    } else if (lower === 'memory stats') {
      output = `ENTERPRISE MEMORY SYSTEM STATS:
- Milvus Long-Term Vector Store: 1,489,200 indexed embeddings (HNSW index)
- Neo4j Knowledge Graph: 84,120 entity nodes | 219,400 directed relations
- Short-Term Context Windows: 110 active agent sliding windows (Avg 24,000 tokens)`;
      status = 'info';
    } else {
      output = `Command not recognized: '${cmd}'. Type 'help' for available CLI commands.`;
      status = 'error';
    }

    setHistory(prev => [
      ...prev,
      {
        id: `term-${Date.now()}`,
        command: cmd,
        output,
        timestamp: new Date().toLocaleTimeString(),
        status
      }
    ]);
    setInput('');
  };

  return (
    <div className="h-full flex flex-col bg-gray-950 text-gray-100 overflow-hidden font-mono text-xs">
      {/* Top CLI Header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-800 bg-gray-900">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
          <span className="ml-2 font-bold text-gray-200">agi-company-os@enterprise-master-01:~#</span>
        </div>
        <span className="text-gray-500 text-[11px]">BASH (POSIX SANDBOX RUNTIME)</span>
      </div>

      {/* Terminal History */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {history.map(item => (
          <div key={item.id} className="space-y-1">
            <div className="flex items-center gap-2 text-blue-400 font-bold">
              <span>agi-company-os@enterprise-master-01:~#</span>
              <span className="text-white">{item.command}</span>
            </div>
            <pre className={`whitespace-pre-wrap leading-relaxed pl-4 border-l-2 ${
              item.status === 'error'
                ? 'text-rose-400 border-rose-500'
                : item.status === 'success'
                ? 'text-emerald-400 border-emerald-500'
                : 'text-gray-300 border-gray-700'
            }`}>
              {item.output}
            </pre>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleCommand} className="p-4 border-t border-gray-800 bg-gray-900 flex items-center gap-2">
        <span className="text-blue-400 font-bold">agi-company-os@enterprise-master-01:~#</span>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type 'help', 'swarm status', 'services status', 'k8s get pods', or 'router benchmark'..."
          className="flex-1 bg-transparent text-white focus:outline-none font-mono text-xs"
          autoFocus
        />
      </form>
    </div>
  );
};
