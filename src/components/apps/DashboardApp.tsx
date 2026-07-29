import React, { useState, useEffect } from 'react';
import { INITIAL_ENTERPRISE_METRICS, LATENCY_HISTORY_DATA, DEPARTMENT_TOKEN_DISTRIBUTION } from '../../data/mockTelemetry';
import { Badge } from '../common/Badge';
import { OsIcon } from '../common/Icons';

export const DashboardApp: React.FC = () => {
  const [metrics, setMetrics] = useState(INITIAL_ENTERPRISE_METRICS);
  const [isLive, setIsLive] = useState(true);

  // Simulate real-time enterprise telemetry fluctuations
  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      setMetrics(prev => {
        const tokenJitter = Math.floor((Math.random() - 0.45) * 800);
        const gpuJitter = Number(((Math.random() - 0.5) * 1.5).toFixed(1));
        const costJitter = Number(((Math.random() - 0.4) * 0.05).toFixed(2));
        
        return {
          ...prev,
          liveTokenUsage: {
            ...prev.liveTokenUsage,
            totalTokensToday: prev.liveTokenUsage.totalTokensToday + Math.max(100, prev.liveTokenUsage.tokensPerSecond + tokenJitter),
            tokensPerSecond: Math.max(12000, Math.min(35000, prev.liveTokenUsage.tokensPerSecond + tokenJitter))
          },
          compute: {
            ...prev.compute,
            gpuUtilization: Math.max(50, Math.min(99, Number((prev.compute.gpuUtilization + gpuJitter).toFixed(1)))),
            cpuUtilization: Math.max(30, Math.min(95, Number((prev.compute.cpuUtilization + gpuJitter * 0.7).toFixed(1))))
          },
          cost: {
            ...prev.cost,
            hourlyCostUsd: Math.max(20, Number((prev.cost.hourlyCostUsd + costJitter).toFixed(2))),
            monthToDateUsd: Number((prev.cost.monthToDateUsd + costJitter).toFixed(2))
          }
        };
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-y-auto p-6 space-y-6">
      {/* Top Controls & Live Indicator */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-os-border">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            Enterprise Real-Time Telemetry Dashboard
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Monitoring 10,000+ AI agents across 107 microservices & 14 infrastructure layers
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              isLive
                ? 'bg-emerald-900/30 text-emerald-300 border-emerald-800'
                : 'bg-gray-800 text-gray-400 border-gray-700'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'}`} />
            {isLive ? 'STREAMING LIVE' : 'STREAM PAUSED'}
          </button>
          <Badge variant="blue" size="md">
            SLA: 99.99% Uptime
          </Badge>
        </div>
      </div>

      {/* Primary KPI Grid (8 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Token Spend Card */}
        <div className="p-4 rounded-xl bg-os-card border border-os-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium uppercase tracking-wider">Tokens Consumed (Today)</span>
            <OsIcon name="zap" className="text-amber-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold font-mono text-white">
              {(metrics.liveTokenUsage.totalTokensToday / 1000000).toFixed(2)}M
            </div>
            <div className="text-xs text-emerald-400 font-mono mt-1">
              +{metrics.liveTokenUsage.tokensPerSecond.toLocaleString()} tok/sec
            </div>
          </div>
        </div>

        {/* GPU Utilization Card */}
        <div className="p-4 rounded-xl bg-os-card border border-os-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium uppercase tracking-wider">GPU Cluster Load (H100/A100)</span>
            <OsIcon name="cpu" className="text-purple-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold font-mono text-white">
              {metrics.compute.gpuUtilization}%
            </div>
            <div className="w-full bg-gray-800 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-purple-500 h-full transition-all duration-500"
                style={{ width: `${metrics.compute.gpuUtilization}%` }}
              />
            </div>
          </div>
        </div>

        {/* Hourly FinOps Cost */}
        <div className="p-4 rounded-xl bg-os-card border border-os-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium uppercase tracking-wider">Hourly AI & Cloud Cost</span>
            <OsIcon name="dollar" className="text-emerald-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold font-mono text-white">
              ${metrics.cost.hourlyCostUsd.toFixed(2)} / hr
            </div>
            <div className="text-xs text-gray-400 font-mono mt-1">
              MTD: ${metrics.cost.monthToDateUsd.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Active Agents & Swarm Health */}
        <div className="p-4 rounded-xl bg-os-card border border-os-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-medium uppercase tracking-wider">Active Agent Workers</span>
            <OsIcon name="agent-marketplace" className="text-blue-400" />
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold font-mono text-white">
              {metrics.reliability.activeAgentCount.toLocaleString()} / {metrics.reliability.totalAgentCapacity.toLocaleString()}
            </div>
            <div className="text-xs text-emerald-400 font-mono mt-1">
              99.6% Task Success Rate
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Latency Chart & Token Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Latency History & API Performance (2 columns) */}
        <div className="lg:col-span-2 p-5 rounded-xl bg-os-card border border-os-border flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-white">API Latency & Throughput Trend</h3>
              <p className="text-xs text-gray-400">Average p50/p99 microservice response times (ms) over the last 30 minutes</p>
            </div>
            <Badge variant="emerald">Avg: {metrics.reliability.apiLatencyAvgMs}ms</Badge>
          </div>
          <div className="flex-1 flex items-end gap-4 h-48 pt-6 border-b border-gray-800 pb-2">
            {LATENCY_HISTORY_DATA.map((point, idx) => {
              const heightPct = Math.min(100, Math.max(20, (point.latency / 200) * 100));
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                  <div className="text-[10px] font-mono text-gray-400">{point.latency}ms</div>
                  <div className="w-full bg-blue-600/30 hover:bg-blue-500/50 transition-all rounded-t-sm flex items-end justify-center" style={{ height: `${heightPct}%` }}>
                    <div className="w-full bg-blue-500 h-1 rounded-t-sm" />
                  </div>
                  <div className="text-[10px] font-mono text-gray-500">{point.time}</div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-gray-400 font-mono">
            <span>Throughput: 14,820 req/sec</span>
            <span>Error Rate: 0.04%</span>
            <span>Active Pods: 214/214</span>
          </div>
        </div>

        {/* Department Token Distribution */}
        <div className="p-5 rounded-xl bg-os-card border border-os-border flex flex-col">
          <h3 className="text-base font-semibold text-white mb-1">Department Token Allocation</h3>
          <p className="text-xs text-gray-400 mb-4">Live token expenditure across 12 departments</p>
          <div className="space-y-3 flex-1">
            {DEPARTMENT_TOKEN_DISTRIBUTION.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-300 truncate">{item.department}</span>
                  <span className="text-gray-400">{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-500 h-full rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Microservice Layer Health Table */}
      <div className="p-5 rounded-xl bg-os-card border border-os-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-semibold text-white">System Health by Architectural Layer</h3>
            <p className="text-xs text-gray-400">Live health checks for all 14 layers & 107 distributed microservices</p>
          </div>
          <Badge variant="emerald">107/107 Online</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 font-semibold uppercase tracking-wider">
                <th className="py-2.5 px-3">Architectural Layer</th>
                <th className="py-2.5 px-3">Services Count</th>
                <th className="py-2.5 px-3">Primary DB / Cache</th>
                <th className="py-2.5 px-3">Avg Latency</th>
                <th className="py-2.5 px-3">Throughput</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 font-mono">
              {[
                { layer: 'Identity & Auth', count: 7, db: 'PostgreSQL / Redis v7', latency: '12ms', rps: '4,210 rps', status: 'ONLINE' },
                { layer: 'Gateway & Routing', count: 7, db: 'PostgreSQL / Redis Cluster', latency: '8ms', rps: '14,820 rps', status: 'ONLINE' },
                { layer: 'Organization & Workspace', count: 7, db: 'PostgreSQL Cluster v16', latency: '14ms', rps: '1,980 rps', status: 'ONLINE' },
                { layer: 'Workflow & Orchestration', count: 8, db: 'PostgreSQL / MSK Kafka', latency: '18ms', rps: '3,450 rps', status: 'ONLINE' },
                { layer: 'Multi-Agent Engine', count: 10, db: 'Milvus / Neo4j Graph', latency: '21ms', rps: '6,120 rps', status: 'ONLINE' },
                { layer: 'Multi-LLM & Inference', count: 10, db: 'Redis Cluster / Milvus', latency: '145ms', rps: '2,890 rps', status: 'ONLINE' },
                { layer: 'Memory & RAG', count: 8, db: 'Milvus HNSW / Neo4j', latency: '9ms', rps: '4,510 rps', status: 'ONLINE' },
                { layer: 'Tool & Sandbox Execution', count: 8, db: 'Firecracker VM / S3', latency: '32ms', rps: '1,120 rps', status: 'ONLINE' },
                { layer: 'Media & Generative AI', count: 7, db: 'S3 Storage / PostgreSQL', latency: '210ms', rps: '420 rps', status: 'ONLINE' },
                { layer: 'Collaboration & Realtime', count: 7, db: 'Redis Pub/Sub / Yjs CRDT', latency: '11ms', rps: '8,400 rps', status: 'ONLINE' },
                { layer: 'Storage & Document', count: 7, db: 'S3 / Elasticsearch', latency: '15ms', rps: '2,310 rps', status: 'ONLINE' },
                { layer: 'Data & Analytics', count: 7, db: 'ClickHouse / Kafka', latency: '16ms', rps: '12,500 rps', status: 'ONLINE' },
                { layer: 'Security & Compliance', count: 7, db: 'HashiCorp Vault / WORM', latency: '7ms', rps: '5,890 rps', status: 'ONLINE' },
                { layer: 'Quality & Testing', count: 7, db: 'PostgreSQL Cluster v16', latency: '19ms', rps: '1,780 rps', status: 'ONLINE' }
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-os-hover/50 transition-colors">
                  <td className="py-2.5 px-3 font-semibold text-white">{row.layer}</td>
                  <td className="py-2.5 px-3 text-blue-300">{row.count} services</td>
                  <td className="py-2.5 px-3 text-gray-400">{row.db}</td>
                  <td className="py-2.5 px-3 text-emerald-400">{row.latency}</td>
                  <td className="py-2.5 px-3 text-gray-300">{row.rps}</td>
                  <td className="py-2.5 px-3">
                    <Badge variant="emerald">{row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
