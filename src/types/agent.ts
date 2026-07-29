export type Department =
  | 'Executive Suite'
  | 'Engineering & Development'
  | 'Product & Program Management'
  | 'Design & Creative'
  | 'QA & Testing'
  | 'DevOps, Cloud & SRE'
  | 'Security & Compliance'
  | 'Data & Analytics'
  | 'Legal, Finance & Tax'
  | 'Marketing, Sales & Growth'
  | 'Research, Medical & Scientific'
  | 'Creative Production & Media';

export type AutonomyLevel = 'L1_ASSISTED' | 'L2_MONITORED' | 'L3_DELEGATED' | 'L4_AUTONOMOUS' | 'L5_SWARM_LEADER';

export type AgentStatus = 'IDLE' | 'THINKING' | 'EXECUTING' | 'WAITING_APPROVAL' | 'COLLABORATING' | 'REPAIRING' | 'OFFLINE';

export interface AgentSkill {
  name: string;
  level: number; // 1 - 100
  category: 'Coding' | 'Architecture' | 'Reasoning' | 'Review' | 'Testing' | 'Management' | 'Communication' | 'Security' | 'Design' | 'Finance';
}

export interface AgentTool {
  id: string;
  name: string;
  category: 'REST_API' | 'CLI' | 'DATABASE' | 'CODE_SANDBOX' | 'BROWSER' | 'VECTOR_SEARCH' | 'FILESYSTEM' | 'GIT_CLIENT';
  description: string;
  requiredPermission: string;
}

export interface AgentMemoryConfig {
  contextWindowTokens: number;
  longTermMemoryEnabled: boolean;
  vectorNamespace: string;
  knowledgeGraphCollections: string[];
  sharedMemoryAccess: string[];
}

export interface AgentMetrics {
  tasksCompleted: number;
  successRate: number; // e.g. 98.6
  avgLatencyMs: number;
  totalTokensConsumed: number;
  hourlyCostUsd: number;
  rejectionCount: number;
  codePRsMerged: number;
  peerReviewScore: number; // 0 - 100
}

export interface AgentSpecification {
  id: string;
  name: string;
  title: string;
  department: Department;
  avatar: string;
  systemPrompt: string;
  coreGoals: string[];
  skills: AgentSkill[];
  tools: AgentTool[];
  memoryConfig: AgentMemoryConfig;
  autonomyLevel: AutonomyLevel;
  hourlyCost: number;
  metrics: AgentMetrics;
  canDelegateTo: string[]; // Agent IDs or roles
  supervisorId?: string;
  tags: string[];
}

export type PriorityLevel = 'LOW' | 'NORMAL' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface SwarmMessage {
  id: string;
  timestamp: string;
  senderId: string;
  senderName: string;
  receiverId: string | 'BROADCAST' | 'SWARM_LEADER';
  type: 'TASK_ASSIGN' | 'TASK_RESULT' | 'CODE_REVIEW' | 'PR_MERGE' | 'VOTE_REQUEST' | 'VOTE_RESPONSE' | 'CONFLICT_ALERT' | 'CHAT' | 'MEMORY_SYNC';
  content: string;
  payload?: Record<string, any>;
  priority: PriorityLevel;
  status: 'PENDING' | 'ACKNOWLEDGED' | 'COMPLETED' | 'REJECTED';
}

export interface SwarmTask {
  id: string;
  title: string;
  description: string;
  assignedAgentId: string;
  supervisorId: string;
  status: 'QUEUED' | 'IN_PROGRESS' | 'REVIEWING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
  progress: number; // 0 - 100
  createdAt: string;
  updatedAt: string;
  priority: PriorityLevel;
  riskScore: number; // 0 - 10
  estimatedCostUsd: number;
  subtaskIds: string[];
  dependencies: string[];
  outputArtifacts?: string[];
}
