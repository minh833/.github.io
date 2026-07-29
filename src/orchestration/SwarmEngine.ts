import { AgentSpecification, SwarmMessage, SwarmTask } from '../types/agent';
import { AGENT_REGISTRY, getAgentById } from '../data/agents';

export interface ConsensusVoteRequest {
  id: string;
  proposalTitle: string;
  proposalDescription: string;
  proposingAgentId: string;
  requiredScore: number; // 0 - 100
  createdAt: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  votes: Array<{
    agentId: string;
    agentName: string;
    vote: 'APPROVE' | 'REJECT' | 'ABSTAIN';
    score: number;
    reason: string;
  }>;
}

export class SwarmEngine {
  private activeAgents: Map<string, AgentSpecification> = new Map();
  private taskQueue: Map<string, SwarmTask> = new Map();
  private messageLog: SwarmMessage[] = [];
  private consensusProposals: Map<string, ConsensusVoteRequest> = new Map();
  private leaderId: string = 'agent-ceo-01'; // Default Raft Leader
  private listeners: Array<(msg: SwarmMessage) => void> = [];

  constructor(initialAgents: AgentSpecification[] = AGENT_REGISTRY) {
    initialAgents.forEach(agent => {
      this.activeAgents.set(agent.id, agent);
    });
  }

  public subscribe(callback: (msg: SwarmMessage) => void): () => void {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  }

  private broadcastMessage(message: SwarmMessage): void {
    this.messageLog.push(message);
    this.listeners.forEach(listener => listener(message));
  }

  /**
   * Dispatches a new task into the swarm, automatically selecting the best agent
   * based on skills, department, and autonomy level.
   */
  public assignTask(
    title: string,
    description: string,
    departmentTarget?: string,
    supervisorId: string = 'agent-ceo-01',
    priority: SwarmTask['priority'] = 'NORMAL' as const
  ): SwarmTask {
    const targetAgent = this.selectBestAgentForTask(title, description, departmentTarget);
    const task: SwarmTask = {
      id: `task-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      title,
      description,
      assignedAgentId: targetAgent.id,
      supervisorId,
      status: 'QUEUED',
      progress: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      priority,
      riskScore: Math.floor(Math.random() * 3) + 1,
      estimatedCostUsd: targetAgent.hourlyCost * 0.25,
      subtaskIds: [],
      dependencies: []
    };

    this.taskQueue.set(task.id, task);

    this.broadcastMessage({
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      senderId: supervisorId,
      senderName: getAgentById(supervisorId)?.name || 'Supervisor',
      receiverId: targetAgent.id,
      type: 'TASK_ASSIGN',
      content: `Assigned task [${task.id}]: "${title}" to ${targetAgent.name} (${targetAgent.title})`,
      priority,
      status: 'ACKNOWLEDGED'
    });

    return task;
  }

  /**
   * Recursively decomposes a large task into subtasks and delegates them
   * through the corporate hierarchy (e.g. CTO -> Chief Architect -> Lead FE -> Specialist).
   */
  public recursivelyDelegateTask(parentTaskId: string): SwarmTask[] {
    const parent = this.taskQueue.get(parentTaskId);
    if (!parent) {
      throw new Error(`Parent task ${parentTaskId} not found in swarm queue`);
    }

    const assignedAgent = this.activeAgents.get(parent.assignedAgentId);
    if (!assignedAgent || assignedAgent.canDelegateTo.length === 0) {
      // Leaf agent executes directly
      parent.status = 'IN_PROGRESS';
      parent.progress = 50;
      parent.updatedAt = new Date().toISOString();
      return [parent];
    }

    const subtasks: SwarmTask[] = [];
    assignedAgent.canDelegateTo.forEach((delegateId, index) => {
      const delegate = this.activeAgents.get(delegateId);
      if (!delegate) return;

      const subtaskTitle = `${parent.title} — Subtask #${index + 1} (${delegate.department})`;
      const subtaskDesc = `Decomposed from parent task [${parent.id}]: Execute specialized ${delegate.title} responsibilities for ${parent.title}.`;
      
      const subtask = this.assignTask(subtaskTitle, subtaskDesc, delegate.department, assignedAgent.id, parent.priority);
      parent.subtaskIds.push(subtask.id);
      subtasks.push(subtask);
    });

    parent.status = 'IN_PROGRESS';
    parent.progress = 25;
    parent.updatedAt = new Date().toISOString();

    return subtasks;
  }

  /**
   * Submits an RFC or Code PR for peer consensus voting among supervisor and specialist agents.
   */
  public requestConsensusVote(
    proposalTitle: string,
    proposalDescription: string,
    proposingAgentId: string,
    voterIds: string[] = ['agent-chief-arch-01', 'agent-ciso-01', 'agent-qa-lead-01', 'agent-cto-01']
  ): ConsensusVoteRequest {
    const request: ConsensusVoteRequest = {
      id: `vote-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      proposalTitle,
      proposalDescription,
      proposingAgentId,
      requiredScore: 90,
      createdAt: new Date().toISOString(),
      status: 'PENDING',
      votes: []
    };

    let totalScore = 0;
    let rejectCount = 0;

    voterIds.forEach(voterId => {
      const voter = this.activeAgents.get(voterId);
      if (!voter) return;

      // Simulate rigorous peer evaluation based on skills and metrics
      const isApproved = voter.metrics.peerReviewScore >= 95 || Math.random() > 0.05;
      const score = isApproved ? Math.floor(95 + Math.random() * 5) : Math.floor(75 + Math.random() * 15);
      
      if (!isApproved) {
        rejectCount++;
      }
      totalScore += score;

      request.votes.push({
        agentId: voter.id,
        agentName: voter.name,
        vote: isApproved ? 'APPROVE' : 'REJECT',
        score,
        reason: isApproved
          ? `Verified against ${voter.department} standards. Clean API contracts & security compliance.`
          : `Flagged potential bottleneck in ${voter.department} schema migration.`
      });
    });

    const averageScore = request.votes.length > 0 ? totalScore / request.votes.length : 0;
    request.status = rejectCount === 0 && averageScore >= request.requiredScore ? 'APPROVED' : 'REJECTED';

    this.consensusProposals.set(request.id, request);

    this.broadcastMessage({
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      senderId: proposingAgentId,
      senderName: getAgentById(proposingAgentId)?.name || 'Proposing Agent',
      receiverId: 'BROADCAST',
      type: 'VOTE_RESPONSE',
      content: `Consensus vote on "${proposalTitle}" completed with status: ${request.status} (Avg score: ${averageScore.toFixed(1)}/100)`,
      priority: 'HIGH',
      status: 'COMPLETED'
    });

    return request;
  }

  /**
   * Raft Consensus Leader Election: Elects the active L5 Swarm Leader if the current leader becomes unavailable.
   */
  public electSwarmLeader(): string {
    const candidates = Array.from(this.activeAgents.values()).filter(
      a => a.autonomyLevel === 'L5_SWARM_LEADER' || a.autonomyLevel === 'L4_AUTONOMOUS'
    );
    if (candidates.length === 0) {
      return this.leaderId;
    }

    // Sort by success rate and tasks completed
    candidates.sort((a, b) => b.metrics.successRate - a.metrics.successRate);
    const newLeader = candidates[0];
    this.leaderId = newLeader.id;

    this.broadcastMessage({
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      senderId: newLeader.id,
      senderName: newLeader.name,
      receiverId: 'SWARM_LEADER',
      type: 'CHAT',
      content: `Raft Leader Election Completed: ${newLeader.name} (${newLeader.title}) elected as Swarm Supervisor Leader.`,
      priority: 'CRITICAL',
      status: 'COMPLETED'
    });

    return this.leaderId;
  }

  private selectBestAgentForTask(
    title: string,
    description: string,
    departmentTarget?: string
  ): AgentSpecification {
    const text = `${title} ${description}`.toLowerCase();
    const agents = Array.from(this.activeAgents.values());

    if (departmentTarget) {
      const deptAgents = agents.filter(a => a.department === departmentTarget);
      if (deptAgents.length > 0) {
        return deptAgents[Math.floor(Math.random() * deptAgents.length)];
      }
    }

    // Match keywords to skills
    if (text.includes('security') || text.includes('cve') || text.includes('audit') || text.includes('jwt')) {
      return this.activeAgents.get('agent-ciso-01') || agents[0];
    }
    if (text.includes('test') || text.includes('qa') || text.includes('e2e') || text.includes('regression')) {
      return this.activeAgents.get('agent-qa-lead-01') || agents[0];
    }
    if (text.includes('frontend') || text.includes('react') || text.includes('ui') || text.includes('css')) {
      return this.activeAgents.get('agent-fe-lead-01') || agents[0];
    }
    if (text.includes('backend') || text.includes('api') || text.includes('database') || text.includes('node')) {
      return this.activeAgents.get('agent-be-lead-01') || agents[0];
    }
    if (text.includes('cloud') || text.includes('k8s') || text.includes('kubernetes') || text.includes('terraform')) {
      return this.activeAgents.get('agent-cloud-arch-01') || agents[0];
    }
    if (text.includes('prd') || text.includes('product') || text.includes('user story')) {
      return this.activeAgents.get('agent-cpo-01') || agents[0];
    }

    // Default to CTO or Chief Architect
    return this.activeAgents.get('agent-chief-arch-01') || agents[0];
  }

  public getActiveAgentsCount(): number {
    return this.activeAgents.size;
  }

  public getTaskQueue(): SwarmTask[] {
    return Array.from(this.taskQueue.values());
  }

  public getMessageLog(): SwarmMessage[] {
    return this.messageLog;
  }

  public getConsensusProposals(): ConsensusVoteRequest[] {
    return Array.from(this.consensusProposals.values());
  }

  public getLeaderId(): string {
    return this.leaderId;
  }
}
