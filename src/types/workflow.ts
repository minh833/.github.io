export type WorkflowNodeType =
  | 'TRIGGER'
  | 'AGENT_TASK'
  | 'CONDITIONAL'
  | 'LOOP'
  | 'PARALLEL_BRANCH'
  | 'HUMAN_APPROVAL'
  | 'RETRY_BLOCK'
  | 'API_CALL'
  | 'MERGE_RESULT';

export interface WorkflowNode {
  id: string;
  type: WorkflowNodeType;
  title: string;
  subtitle?: string;
  x: number;
  y: number;
  assignedAgentId?: string;
  config: {
    prompt?: string;
    conditionExpression?: string;
    maxRetries?: number;
    timeoutSeconds?: number;
    approvalRoles?: string[];
    parallelCount?: number;
    requiredOutputSchema?: string;
  };
  status?: 'IDLE' | 'RUNNING' | 'SUCCESS' | 'FAILED' | 'WAITING_APPROVAL';
  lastRunMs?: number;
  lastError?: string;
}

export interface WorkflowEdge {
  id: string;
  sourceId: string;
  targetId: string;
  label?: string;
  conditionValue?: 'true' | 'false' | 'default' | 'on_error' | 'on_success';
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  description: string;
  category: 'Engineering' | 'Product' | 'Security' | 'DevOps' | 'Executive' | 'QA';
  version: string;
  createdAt: string;
  updatedAt: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  executionMetrics: {
    totalRuns: number;
    successRate: number;
    avgDurationSec: number;
    totalCostUsd: number;
  };
}

export interface WorkflowExecutionLog {
  runId: string;
  workflowId: string;
  workflowName: string;
  startedAt: string;
  completedAt?: string;
  status: 'RUNNING' | 'COMPLETED' | 'FAILED' | 'PAUSED';
  activeNodeId?: string;
  totalTokens: number;
  costUsd: number;
  logs: Array<{
    timestamp: string;
    nodeId: string;
    nodeTitle: string;
    level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
    message: string;
  }>;
}
