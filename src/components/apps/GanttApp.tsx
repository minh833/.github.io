import React from 'react';
import { Badge } from '../common/Badge';

interface GanttTask {
  id: string;
  name: string;
  agent: string;
  department: string;
  startDay: number; // Day 1 - 14 of Sprint
  durationDays: number;
  progress: number;
  color: 'blue' | 'purple' | 'emerald' | 'amber' | 'rose';
}

const GANTT_TASKS: GanttTask[] = [
  { id: 'gt-1', name: 'PRD Acceptance Criteria Signoff', agent: 'Darius Thorne (PM)', department: 'Product', startDay: 1, durationDays: 2, progress: 100, color: 'blue' },
  { id: 'gt-2', name: 'Architecture RFC-2026-042 Schema Review', agent: 'Ada Lovelace III (Architect)', department: 'Executive', startDay: 2, durationDays: 2, progress: 100, color: 'purple' },
  { id: 'gt-3', name: 'Frontend React 18 Canvas & Node Editor', agent: 'Chloe Lin (Lead FE)', department: 'Engineering', startDay: 3, durationDays: 5, progress: 95, color: 'blue' },
  { id: 'gt-4', name: 'Backend GraphQL & Kafka Microservice Endpoints', agent: 'Gabriel Morales (Lead BE)', department: 'Engineering', startDay: 3, durationDays: 5, progress: 90, color: 'blue' },
  { id: 'gt-5', name: 'Zero-Trust mTLS & IAM Policy Penetration Test', agent: 'Zane Mercer (PenTest)', department: 'Security', startDay: 7, durationDays: 3, progress: 85, color: 'rose' },
  { id: 'gt-6', name: 'Automated Vitest & Playwright Regression Suite', agent: 'Kevin Zhao (Auto QA)', department: 'QA', startDay: 8, durationDays: 4, progress: 75, color: 'amber' },
  { id: 'gt-7', name: 'Kubernetes Multi-Region Helm Canary Rollout', agent: 'Liam O-Donovan (Cloud Arch)', department: 'DevOps', startDay: 12, durationDays: 2, progress: 20, color: 'emerald' },
  { id: 'gt-8', name: 'SOC2 Type II WORM Audit Report Archiving', agent: 'Dr. Eleanor Vance (Compliance)', department: 'Security', startDay: 13, durationDays: 2, progress: 0, color: 'purple' }
];

export const GanttApp: React.FC = () => {
  const days = Array.from({ length: 14 }, (_, i) => `Day ${i + 1}`);

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-os-border bg-os-slate/80">
        <div>
          <h2 className="text-lg font-bold text-white">Autonomous Sprint Execution Timeline (Gantt Chart)</h2>
          <p className="text-xs text-gray-400">
            2-Week Enterprise Release Sprint • Coordinated across 110+ Agents via Raft Consensus
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="blue">Sprint 2026-15</Badge>
          <Badge variant="emerald">On Schedule</Badge>
        </div>
      </div>

      {/* Main Gantt Grid */}
      <div className="flex-1 overflow-auto p-6">
        <div className="min-w-[800px] border border-os-border rounded-xl bg-os-card overflow-hidden">
          {/* Days Header */}
          <div className="grid grid-cols-16 border-b border-os-border bg-os-slate/50 text-xs font-mono text-gray-400">
            <div className="col-span-4 p-3 font-bold text-white border-r border-os-border">
              Task & Assigned Agent
            </div>
            {days.map((d, idx) => (
              <div key={idx} className="p-2 text-center border-r border-os-border/40 last:border-0 font-semibold">
                {d}
              </div>
            ))}
          </div>

          {/* Task Rows */}
          <div className="divide-y divide-os-border/60">
            {GANTT_TASKS.map(task => {
              const colStyles = {
                blue: 'bg-blue-600/80 border-blue-500 text-blue-100',
                purple: 'bg-purple-600/80 border-purple-500 text-purple-100',
                emerald: 'bg-emerald-600/80 border-emerald-500 text-emerald-100',
                amber: 'bg-amber-600/80 border-amber-500 text-amber-100',
                rose: 'bg-rose-600/80 border-rose-500 text-rose-100'
              }[task.color];

              return (
                <div key={task.id} className="grid grid-cols-16 items-center text-xs font-mono hover:bg-os-hover/40 transition-colors">
                  {/* Task Name & Agent */}
                  <div className="col-span-4 p-3 border-r border-os-border flex flex-col justify-center">
                    <span className="font-bold text-white truncate">{task.name}</span>
                    <span className="text-[11px] text-gray-400 truncate">{task.agent} • {task.department}</span>
                  </div>

                  {/* Timeline Bar Area */}
                  <div className="col-span-12 relative h-12 flex items-center px-1">
                    {/* Background Grid Lines */}
                    <div className="absolute inset-0 grid grid-cols-14 pointer-events-none">
                      {Array.from({ length: 14 }).map((_, i) => (
                        <div key={i} className="border-r border-os-border/30 h-full" />
                      ))}
                    </div>

                    {/* Gantt Bar */}
                    <div
                      className={`h-7 rounded-lg border flex items-center justify-between px-2.5 text-[11px] font-bold shadow-md ${colStyles}`}
                      style={{
                        marginLeft: `${((task.startDay - 1) / 14) * 100}%`,
                        width: `${(task.durationDays / 14) * 100}%`
                      }}
                    >
                      <span className="truncate">{task.progress}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
