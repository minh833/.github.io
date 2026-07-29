export type AppId =
  | 'dashboard'
  | 'workflow-builder'
  | 'agent-marketplace'
  | 'swarm-collaboration'
  | 'project-generator'
  | 'microservices-explorer'
  | 'org-chart'
  | 'llm-router'
  | 'code-editor'
  | 'terminal'
  | 'kanban'
  | 'gantt'
  | 'security-center'
  | 'docs-viewer';

export interface OSWindow {
  id: AppId;
  title: string;
  icon: string; // Lucide icon name
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  badgeCount?: number;
}

export interface OSNotification {
  id: string;
  timestamp: string;
  title: string;
  message: string;
  category: 'SWARM' | 'SYSTEM' | 'SECURITY' | 'BILLING' | 'WORKFLOW';
  level: 'info' | 'success' | 'warning' | 'error';
  isRead: boolean;
  appId?: AppId;
}

export interface TerminalHistoryItem {
  id: string;
  command: string;
  output: string;
  timestamp: string;
  status: 'success' | 'error' | 'info';
}

export interface EnterpriseResourceMetrics {
  liveTokenUsage: {
    totalTokensToday: number;
    tokensPerSecond: number;
    promptTokens: number;
    completionTokens: number;
  };
  compute: {
    gpuUtilization: number; // 0 - 100
    cpuUtilization: number; // 0 - 100
    memoryUsedGb: number;
    memoryTotalGb: number;
  };
  cost: {
    hourlyCostUsd: number;
    dailyBudgetUsd: number;
    monthToDateUsd: number;
  };
  reliability: {
    apiLatencyAvgMs: number;
    successRate: number; // 0 - 100
    errorRate: number; // 0 - 100
    activeAgentCount: number;
    totalAgentCapacity: number;
  };
}
