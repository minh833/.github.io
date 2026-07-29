import React, { useState } from 'react';
import { SwarmTask } from '../../types/agent';
import { AGENT_REGISTRY, getAgentById } from '../../data/agents';
import { Badge } from '../common/Badge';

const INITIAL_TASKS: SwarmTask[] = [
  {
    id: 'task-kanban-101',
    title: 'Migrate Redis Cluster from v6 to v7 with Zero Downtime',
    description: 'Execute rolling restart of Redis cluster nodes and verify cache hit rate stability.',
    assignedAgentId: 'agent-db-eng-01',
    supervisorId: 'agent-cloud-arch-01',
    status: 'IN_PROGRESS',
    progress: 65,
    createdAt: '2026-07-28T09:00:00Z',
    updatedAt: '2026-07-29T04:00:00Z',
    priority: 'HIGH',
    riskScore: 3,
    estimatedCostUsd: 1.20,
    subtaskIds: [],
    dependencies: []
  },
  {
    id: 'task-kanban-102',
    title: 'Audit Multi-LLM Router for Prompt Injection Defense',
    description: 'Verify regex and ABAC filter rules on incoming router payloads.',
    assignedAgentId: 'agent-ciso-01',
    supervisorId: 'agent-ceo-01',
    status: 'REVIEWING',
    progress: 90,
    createdAt: '2026-07-27T14:00:00Z',
    updatedAt: '2026-07-29T03:30:00Z',
    priority: 'CRITICAL',
    riskScore: 2,
    estimatedCostUsd: 2.80,
    subtaskIds: [],
    dependencies: []
  },
  {
    id: 'task-kanban-103',
    title: 'Design Dark-Mode Infinite Canvas Toolbar Icons',
    description: 'Export SVG iconography tokens to Tailwind CSS design tokens.',
    assignedAgentId: 'agent-ui-01',
    supervisorId: 'agent-design-lead-01',
    status: 'COMPLETED',
    progress: 100,
    createdAt: '2026-07-26T10:00:00Z',
    updatedAt: '2026-07-28T16:00:00Z',
    priority: 'NORMAL',
    riskScore: 1,
    estimatedCostUsd: 0.90,
    subtaskIds: [],
    dependencies: []
  },
  {
    id: 'task-kanban-104',
    title: 'Implement k6 Load Simulation for 100,000 Concurrent Agents',
    description: 'Simulate high-frequency Kafka heartbeat ingestion on ClickHouse timeseries DB.',
    assignedAgentId: 'agent-perf-qa-01',
    supervisorId: 'agent-qa-lead-01',
    status: 'QUEUED',
    progress: 0,
    createdAt: '2026-07-29T02:00:00Z',
    updatedAt: '2026-07-29T02:00:00Z',
    priority: 'HIGH',
    riskScore: 4,
    estimatedCostUsd: 3.50,
    subtaskIds: [],
    dependencies: []
  },
  {
    id: 'task-kanban-105',
    title: 'Verify SOC2 Type II Audit Log Immuta-chain Signatures',
    description: 'Check SHA256 cryptographic seal timestamps across WORM archive storage.',
    assignedAgentId: 'agent-compliance-01',
    supervisorId: 'agent-ciso-01',
    status: 'APPROVED',
    progress: 100,
    createdAt: '2026-07-25T08:00:00Z',
    updatedAt: '2026-07-27T17:00:00Z',
    priority: 'NORMAL',
    riskScore: 1,
    estimatedCostUsd: 1.40,
    subtaskIds: [],
    dependencies: []
  }
];

const COLUMNS: Array<{ id: SwarmTask['status']; title: string; color: 'blue' | 'amber' | 'emerald' | 'purple' | 'gray' }> = [
  { id: 'QUEUED', title: 'Queued', color: 'gray' },
  { id: 'IN_PROGRESS', title: 'In Progress', color: 'blue' },
  { id: 'REVIEWING', title: 'Reviewing', color: 'amber' },
  { id: 'APPROVED', title: 'Approved', color: 'purple' },
  { id: 'COMPLETED', title: 'Completed', color: 'emerald' }
];

export const KanbanApp: React.FC = () => {
  const [tasks, setTasks] = useState<SwarmTask[]>(INITIAL_TASKS);

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-os-border bg-os-slate/80">
        <div>
          <h2 className="text-lg font-bold text-white">Autonomous Agent Swarm Kanban Board</h2>
          <p className="text-xs text-gray-400">
            Real-time tracking of distributed agent subtasks across Engineering, QA, Security & DevOps squads
          </p>
        </div>
        <Badge variant="blue">{tasks.length} Active Swarm Tasks</Badge>
      </div>

      {/* Columns */}
      <div className="flex-1 flex gap-5 p-6 overflow-x-auto">
        {COLUMNS.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id);
          return (
            <div
              key={col.id}
              className="w-72 flex-shrink-0 bg-os-card rounded-xl border border-os-border flex flex-col max-h-full overflow-hidden"
            >
              <div className="p-3.5 border-b border-os-border flex items-center justify-between bg-os-slate/50">
                <span className="font-bold text-xs uppercase tracking-wider text-gray-200">{col.title}</span>
                <Badge variant={col.color} size="sm">{colTasks.length}</Badge>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {colTasks.length === 0 ? (
                  <p className="text-gray-600 text-xs text-center py-6 italic font-mono">No tasks in column</p>
                ) : (
                  colTasks.map(task => {
                    const agent = getAgentById(task.assignedAgentId);
                    return (
                      <div
                        key={task.id}
                        className="p-3.5 rounded-xl bg-gray-900 border border-gray-800 hover:border-gray-700 transition-all space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <Badge
                            variant={
                              task.priority === 'CRITICAL'
                                ? 'rose'
                                : task.priority === 'HIGH'
                                ? 'amber'
                                : 'blue'
                            }
                            size="sm"
                          >
                            {task.priority}
                          </Badge>
                          <span className="text-[10px] font-mono text-gray-400">${task.estimatedCostUsd}</span>
                        </div>
                        <h4 className="font-bold text-white text-xs leading-snug">{task.title}</h4>
                        <p className="text-[11px] text-gray-400 font-mono line-clamp-2">{task.description}</p>
                        <div className="pt-2 border-t border-gray-800 flex items-center justify-between text-[11px] font-mono">
                          <div className="flex items-center gap-1.5 text-gray-300">
                            <span>{agent?.avatar || '🤖'}</span>
                            <span className="truncate max-w-[120px]">{agent?.name}</span>
                          </div>
                          <span className="text-emerald-400 font-bold">{task.progress}%</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
