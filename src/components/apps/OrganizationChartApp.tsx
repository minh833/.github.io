import React, { useState } from 'react';
import { AGENT_REGISTRY } from '../../data/agents';
import { Department, AgentSpecification } from '../../types/agent';
import { Badge } from '../common/Badge';
import { OsIcon } from '../common/Icons';

export const OrganizationChartApp: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<Department | 'ALL'>('ALL');

  const getAgentsByDept = (dept: Department) => {
    return AGENT_REGISTRY.filter(a => a.department === dept);
  };

  const cLevelAgents = AGENT_REGISTRY.filter(a => a.department === 'Executive Suite' && a.id.includes('c'));
  const otherExecs = AGENT_REGISTRY.filter(a => a.department === 'Executive Suite' && !a.id.includes('c'));

  const departments: Department[] = [
    'Engineering & Development',
    'Product & Program Management',
    'Design & Creative',
    'QA & Testing',
    'DevOps, Cloud & SRE',
    'Security & Compliance',
    'Data & Analytics',
    'Legal, Finance & Tax',
    'Marketing, Sales & Growth',
    'Research, Medical & Scientific',
    'Creative Production & Media'
  ];

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-y-auto p-6 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 border-b border-os-border gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            AGI Company OS — Autonomous Organization Hierarchy
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Visualizing the supervisory chain of command and departmental squads for {AGENT_REGISTRY.length} autonomous AI agents
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="blue" size="md">
            L5 Swarm Leader: CEO Aurelia Vance
          </Badge>
          <Badge variant="emerald" size="md">
            12 Specialized Departments
          </Badge>
        </div>
      </div>

      {/* CEO & C-Level Executive Suite Tree */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
          <span>👑 Executive Leadership Suite</span>
          <span className="w-2 h-2 rounded-full bg-blue-500" />
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cLevelAgents.map(agent => (
            <div
              key={agent.id}
              className="p-4 rounded-xl bg-os-card border-2 border-blue-500/40 hover:border-blue-500 transition-all flex items-center gap-3"
            >
              <span className="text-3xl p-2 bg-gray-900 rounded-lg border border-gray-800">{agent.avatar}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-white text-sm truncate">{agent.name}</h4>
                  <Badge variant="purple" size="sm">{agent.autonomyLevel.slice(0, 2)}</Badge>
                </div>
                <p className="text-xs text-blue-300 truncate">{agent.title.split('Agent')[0]}</p>
                <div className="text-[10px] text-gray-400 font-mono mt-1">
                  Supervises {agent.canDelegateTo.length} leaders
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* VP & Chief Architects */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {otherExecs.map(agent => (
            <div
              key={agent.id}
              className="p-3.5 rounded-xl bg-gray-900 border border-gray-800 flex items-center gap-3"
            >
              <span className="text-2xl p-2 bg-gray-950 rounded-lg">{agent.avatar}</span>
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-white text-xs truncate">{agent.name}</h4>
                <p className="text-[11px] text-gray-400 truncate">{agent.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 11 Functional Departments Grid */}
      <div className="space-y-6 pt-4 border-t border-os-border">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
          Enterprise Departmental Squads ({departments.length} Departments)
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {departments.map(dept => {
            const agents = getAgentsByDept(dept);
            return (
              <div
                key={dept}
                className="p-5 rounded-xl bg-os-card border border-os-border space-y-3 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                  <h4 className="font-bold text-white text-base flex items-center gap-2">
                    <span>{dept}</span>
                  </h4>
                  <Badge variant="blue">{agents.length} Agents</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {agents.map(agent => (
                    <div
                      key={agent.id}
                      className="p-2.5 rounded-lg bg-gray-900/70 border border-gray-800 flex items-center gap-2 text-xs font-mono"
                    >
                      <span className="text-lg">{agent.avatar}</span>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-white truncate">{agent.name}</div>
                        <div className="text-[10px] text-gray-400 truncate">{agent.title.split('Agent')[0]}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-gray-800 flex items-center justify-between text-[11px] text-gray-400 font-mono">
                  <span>Avg Hourly Cost: ${(agents.reduce((s, a) => s + a.hourlyCost, 0) / (agents.length || 1)).toFixed(2)}/hr</span>
                  <span className="text-emerald-400">99.4% Avg SLA Success</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
