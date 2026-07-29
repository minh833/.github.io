import React, { useState } from 'react';
import { AGENT_REGISTRY } from '../../data/agents';
import { AgentSpecification, Department } from '../../types/agent';
import { Badge } from '../common/Badge';
import { OsIcon } from '../common/Icons';
import { Modal } from '../common/Modal';

const DEPARTMENTS: Array<Department | 'ALL'> = [
  'ALL',
  'Executive Suite',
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

export const AgentMarketplaceApp: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department | 'ALL'>('ALL');
  const [selectedAgent, setSelectedAgent] = useState<AgentSpecification | null>(null);
  const [isCloningModalOpen, setIsCloningModalOpen] = useState(false);
  const [cloneName, setCloneName] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [userAgents, setUserAgents] = useState<AgentSpecification[]>(AGENT_REGISTRY);

  const filteredAgents = userAgents.filter(a => {
    const matchDept = selectedDept === 'ALL' || a.department === selectedDept;
    const matchSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.skills.some(s => s.name.toLowerCase().includes(search.toLowerCase()));
    return matchDept && matchSearch;
  });

  const handleOpenClone = (agent: AgentSpecification) => {
    setSelectedAgent(agent);
    setCloneName(`${agent.name} (Custom Clone)`);
    setCustomPrompt(agent.systemPrompt);
    setIsCloningModalOpen(true);
  };

  const handleConfirmClone = () => {
    if (!selectedAgent) return;
    const newAgent: AgentSpecification = {
      ...selectedAgent,
      id: `agent-clone-${Date.now().toString(36)}`,
      name: cloneName,
      title: `${selectedAgent.title} — Fine-Tuned`,
      systemPrompt: customPrompt,
      autonomyLevel: 'L4_AUTONOMOUS',
      tags: [...selectedAgent.tags, 'custom-clone']
    };
    setUserAgents([newAgent, ...userAgents]);
    setIsCloningModalOpen(false);
  };

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between px-6 py-4 border-b border-os-border bg-os-slate/80 gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            AI Agent Registry & Enterprise Marketplace
          </h2>
          <p className="text-xs text-gray-400">
            Browse {userAgents.length} specialized autonomous AI agents across 12 enterprise departments
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <OsIcon name="search" className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by role, name, or skill (e.g. React, Security, K8s)..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-gray-200 focus:outline-none focus:border-blue-500 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Department Tabs */}
      <div className="flex items-center gap-2 px-6 py-2.5 border-b border-os-border overflow-x-auto bg-os-card/50">
        {DEPARTMENTS.map(dept => {
          const isSelected = selectedDept === dept;
          const count = dept === 'ALL' ? userAgents.length : userAgents.filter(a => a.department === dept).length;
          return (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-gray-800/80 hover:bg-gray-800 text-gray-400 hover:text-gray-200'
              }`}
            >
              <span>{dept}</span>
              <span className="text-[10px] opacity-75 font-mono">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Agents Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAgents.map(agent => (
            <div
              key={agent.id}
              className="p-5 rounded-xl bg-os-card border border-os-border hover:border-gray-700 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl p-2 bg-gray-900 rounded-lg border border-gray-800">
                      {agent.avatar}
                    </span>
                    <div>
                      <h3 className="font-bold text-white text-sm group-hover:text-blue-400 transition-colors">
                        {agent.name}
                      </h3>
                      <p className="text-xs text-gray-400 line-clamp-1">{agent.title}</p>
                    </div>
                  </div>
                  <Badge variant="blue" size="sm">
                    ${agent.hourlyCost.toFixed(2)}/hr
                  </Badge>
                </div>

                <p className="text-xs text-gray-300 line-clamp-3 bg-gray-950/60 p-2.5 rounded-lg border border-gray-800/60 font-mono leading-relaxed">
                  {agent.systemPrompt}
                </p>

                {/* Top Skills */}
                <div>
                  <span className="text-[10px] uppercase font-semibold text-gray-400 block mb-1.5 tracking-wider">
                    Specialized Capabilities
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {agent.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-mono bg-gray-900 border border-gray-800 px-2 py-0.5 rounded text-gray-300 flex items-center gap-1"
                      >
                        <span>{skill.name}</span>
                        <span className="text-blue-400 font-bold">{skill.level}%</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-os-border flex items-center justify-between text-xs font-mono">
                <div className="text-gray-400">
                  <span className="text-emerald-400 font-semibold">{agent.metrics.successRate}%</span> Success •{' '}
                  <span>{agent.metrics.tasksCompleted} Tasks</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenClone(agent)}
                    className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded transition-colors text-[11px]"
                  >
                    Clone & Train
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Clone / Fine-tune Modal */}
      <Modal
        isOpen={isCloningModalOpen}
        onClose={() => setIsCloningModalOpen(false)}
        title={`Clone & Fine-Tune Agent: ${selectedAgent?.name || ''}`}
      >
        <div className="space-y-4 text-xs">
          <div>
            <label className="text-gray-400 block mb-1">Custom Clone Name</label>
            <input
              type="text"
              value={cloneName}
              onChange={e => setCloneName(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 font-mono"
            />
          </div>

          <div>
            <label className="text-gray-400 block mb-1">Fine-Tuned System Prompt & Custom Rules</label>
            <textarea
              rows={6}
              value={customPrompt}
              onChange={e => setCustomPrompt(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-gray-200 font-mono text-xs"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => setIsCloningModalOpen(false)}
              className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmClone}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors"
            >
              Deploy Clone to Swarm
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
