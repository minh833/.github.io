import React, { useState, useEffect } from 'react';
import { SwarmEngine } from '../../orchestration/SwarmEngine';
import { SwarmMessage } from '../../types/agent';
import { AGENT_REGISTRY, getAgentById } from '../../data/agents';
import { Badge } from '../common/Badge';
import { OsIcon } from '../common/Icons';

interface SwarmCollaborationAppProps {
  swarmEngine: SwarmEngine;
}

export const SwarmCollaborationApp: React.FC<SwarmCollaborationAppProps> = ({ swarmEngine }) => {
  const [messages, setMessages] = useState<SwarmMessage[]>(swarmEngine.getMessageLog());
  const [activeTab, setActiveTab] = useState<'chat' | 'tasks' | 'consensus'>('chat');
  const [newPrompt, setNewPrompt] = useState('');
  const [isSimulatingMeeting, setIsSimulatingMeeting] = useState(false);

  useEffect(() => {
    const unsubscribe = swarmEngine.subscribe(msg => {
      setMessages(prev => [...prev, msg]);
    });
    return () => unsubscribe();
  }, [swarmEngine]);

  // Simulate an autonomous multi-agent architectural meeting
  const startVirtualMeeting = async () => {
    setIsSimulatingMeeting(true);
    
    // 1. CEO opens meeting
    swarmEngine.assignTask(
      'Quarterly OKR & Architecture Strategy Meeting',
      'Evaluate multi-region Kubernetes migration and LLM router cost optimization.',
      'Executive Suite',
      'agent-ceo-01',
      'CRITICAL'
    );
    await new Promise(r => setTimeout(r, 600));

    // 2. CTO proposes RFC
    swarmEngine.requestConsensusVote(
      'RFC-2026-042: Multi-Region Kafka & ClickHouse Streaming Architecture',
      'Migrate primary telemetry ingest to 3-region AWS MSK cluster with ClickHouse analytics aggregation.',
      'agent-cto-01',
      ['agent-chief-arch-01', 'agent-ciso-01', 'agent-qa-lead-01', 'agent-cloud-arch-01']
    );
    await new Promise(r => setTimeout(r, 800));

    // 3. Chief Architect delegates to Lead Frontend and Backend
    const tasks = swarmEngine.recursivelyDelegateTask(swarmEngine.getTaskQueue()[0]?.id || '');
    await new Promise(r => setTimeout(r, 600));

    // 4. CISO performs zero-trust audit
    swarmEngine.assignTask(
      'Zero-Trust mTLS & IAM Policy Verification',
      'Audit Kubernetes NetworkPolicies and JWT scopes for the new streaming pipeline.',
      'Security & Compliance',
      'agent-ciso-01',
      'HIGH'
    );

    setIsSimulatingMeeting(false);
  };

  const handleSendPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrompt.trim()) return;

    swarmEngine.assignTask(
      newPrompt.slice(0, 50) + (newPrompt.length > 50 ? '...' : ''),
      newPrompt,
      undefined,
      'agent-ceo-01',
      'NORMAL'
    );
    setNewPrompt('');
  };

  const tasks = swarmEngine.getTaskQueue();
  const proposals = swarmEngine.getConsensusProposals();

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Bar & Meeting Control */}
      <div className="flex flex-wrap items-center justify-between px-6 py-3 border-b border-os-border bg-os-slate/80 gap-3">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              Multi-Agent Autonomous Collaboration & Swarm Hub
            </h2>
            <p className="text-xs text-gray-400">
              Active Raft Leader: <span className="text-amber-400 font-mono">{getAgentById(swarmEngine.getLeaderId())?.name}</span> • 110 Agents Online
            </p>
          </div>

          <div className="flex items-center bg-gray-900 border border-gray-800 rounded-lg p-1 gap-1">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-3 py-1 rounded text-xs transition-colors ${
                activeTab === 'chat' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Swarm Stream ({messages.length})
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`px-3 py-1 rounded text-xs transition-colors ${
                activeTab === 'tasks' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Delegated Tasks ({tasks.length})
            </button>
            <button
              onClick={() => setActiveTab('consensus')}
              className={`px-3 py-1 rounded text-xs transition-colors ${
                activeTab === 'consensus' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Consensus Votes ({proposals.length})
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => swarmEngine.electSwarmLeader()}
            className="px-3 py-1.5 rounded-lg text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 font-mono border border-gray-700 transition-colors"
          >
            Force Raft Election
          </button>
          <button
            onClick={startVirtualMeeting}
            disabled={isSimulatingMeeting}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold shadow-lg transition-all ${
              isSimulatingMeeting
                ? 'bg-amber-600/50 text-amber-200 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30'
            }`}
          >
            <OsIcon name="swarm-collaboration" size={14} />
            {isSimulatingMeeting ? 'SIMULATING MEETING...' : 'START EXECUTIVE MEETING'}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'chat' && (
          <div className="space-y-4 max-w-4xl mx-auto">
            {messages.length === 0 ? (
              <div className="text-center py-12 text-gray-500 font-mono text-xs">
                No swarm messages yet. Start an Executive Meeting or enter a command below to trigger collaboration...
              </div>
            ) : (
              messages.map((msg, idx) => {
                const sender = getAgentById(msg.senderId);
                const typeBadgeMap: Record<string, 'blue' | 'purple' | 'emerald' | 'rose' | 'gray' | 'amber'> = {
                  TASK_ASSIGN: 'blue',
                  TASK_RESULT: 'emerald',
                  CODE_REVIEW: 'purple',
                  PR_MERGE: 'emerald',
                  VOTE_REQUEST: 'amber',
                  VOTE_RESPONSE: 'purple',
                  CONFLICT_ALERT: 'rose',
                  CHAT: 'emerald',
                  MEMORY_SYNC: 'blue'
                };
                const typeBadge = typeBadgeMap[msg.type] || 'gray';

                return (
                  <div key={idx} className="p-4 rounded-xl bg-os-card border border-os-border space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{sender?.avatar || '🤖'}</span>
                        <span className="font-bold text-white">{msg.senderName}</span>
                        <span className="text-gray-400">→</span>
                        <span className="text-blue-300">
                          {msg.receiverId === 'BROADCAST' ? 'ALL AGENTS' : getAgentById(msg.receiverId)?.name || msg.receiverId}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={typeBadge} size="sm">{msg.type}</Badge>
                        <span className="text-gray-500">{new Date(msg.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-200 font-mono pl-7">{msg.content}</p>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="space-y-3 max-w-4xl mx-auto">
            {tasks.length === 0 ? (
              <div className="text-center py-12 text-gray-500 font-mono text-xs">
                No active tasks in swarm queue.
              </div>
            ) : (
              tasks.map(task => {
                const agent = getAgentById(task.assignedAgentId);
                return (
                  <div key={task.id} className="p-4 rounded-xl bg-os-card border border-os-border flex items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="blue" size="sm">{task.status}</Badge>
                        <span className="text-xs font-bold text-white">{task.title}</span>
                      </div>
                      <p className="text-xs text-gray-400 font-mono">{task.description}</p>
                      <div className="text-[11px] text-gray-500 font-mono">
                        Assigned to: <span className="text-gray-300">{agent?.name}</span> ({agent?.department}) • Cost est: ${task.estimatedCostUsd.toFixed(2)}
                      </div>
                    </div>
                    <div className="text-right font-mono">
                      <div className="text-xs text-emerald-400">{task.progress}%</div>
                      <div className="w-24 bg-gray-800 h-1.5 rounded-full mt-1 overflow-hidden">
                        <div className="bg-emerald-500 h-full" style={{ width: `${task.progress}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === 'consensus' && (
          <div className="space-y-4 max-w-4xl mx-auto">
            {proposals.length === 0 ? (
              <div className="text-center py-12 text-gray-500 font-mono text-xs">
                No RFC or PR consensus votes submitted yet. Start an Executive Meeting to trigger automated voting...
              </div>
            ) : (
              proposals.map(prop => (
                <div key={prop.id} className="p-5 rounded-xl bg-os-card border border-os-border space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">{prop.proposalTitle}</h4>
                      <p className="text-xs text-gray-400 mt-0.5">{prop.proposalDescription}</p>
                    </div>
                    <Badge variant={prop.status === 'APPROVED' ? 'emerald' : 'rose'} size="md">
                      {prop.status}
                    </Badge>
                  </div>

                  {/* Individual Votes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-os-border">
                    {prop.votes.map((v, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-gray-900/80 border border-gray-800 flex flex-col justify-between text-xs font-mono">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-gray-300">{v.agentName}</span>
                          <span className={v.vote === 'APPROVE' ? 'text-emerald-400' : 'text-rose-400'}>
                            {v.vote} ({v.score}/100)
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-400 mt-1 line-clamp-2">{v.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Bottom Command Prompt Input */}
      <form onSubmit={handleSendPrompt} className="p-4 border-t border-os-border bg-os-slate/80 flex items-center gap-3">
        <input
          type="text"
          placeholder="Dispatch a command to the AGI Swarm (e.g. 'Audit all microservice JWT schemas and optimize Redis cluster ttl')..."
          value={newPrompt}
          onChange={e => setNewPrompt(e.target.value)}
          className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-xs text-gray-100 focus:outline-none focus:border-blue-500 font-mono"
        />
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors whitespace-nowrap shadow-lg shadow-blue-600/30"
        >
          Assign to Swarm
        </button>
      </form>
    </div>
  );
};
