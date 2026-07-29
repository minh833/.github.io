import { EnterpriseResourceMetrics } from '../types/os';

export const INITIAL_ENTERPRISE_METRICS: EnterpriseResourceMetrics = {
  liveTokenUsage: {
    totalTokensToday: 148920400,
    tokensPerSecond: 18450,
    promptTokens: 104244280,
    completionTokens: 44676120
  },
  compute: {
    gpuUtilization: 78.4,
    cpuUtilization: 62.1,
    memoryUsedGb: 412.8,
    memoryTotalGb: 512.0
  },
  cost: {
    hourlyCostUsd: 42.80,
    dailyBudgetUsd: 1500.00,
    monthToDateUsd: 28410.50
  },
  reliability: {
    apiLatencyAvgMs: 142,
    successRate: 99.6,
    errorRate: 0.4,
    activeAgentCount: 10420,
    totalAgentCapacity: 12000
  }
};

export const LATENCY_HISTORY_DATA = [
  { time: '04:00', latency: 145, rps: 1240 },
  { time: '04:05', latency: 138, rps: 1380 },
  { time: '04:10', latency: 152, rps: 1510 },
  { time: '04:15', latency: 141, rps: 1420 },
  { time: '04:20', latency: 149, rps: 1610 },
  { time: '04:25', latency: 135, rps: 1350 },
  { time: '04:30', latency: 142, rps: 1480 }
];

export const DEPARTMENT_TOKEN_DISTRIBUTION = [
  { department: 'Engineering & Development', tokens: 52400000, percentage: 35 },
  { department: 'DevOps, Cloud & SRE', tokens: 26800000, percentage: 18 },
  { department: 'QA & Testing', tokens: 22300000, percentage: 15 },
  { department: 'Executive Suite', tokens: 14900000, percentage: 10 },
  { department: 'Product & Program Management', tokens: 11900000, percentage: 8 },
  { department: 'Security & Compliance', tokens: 8900000, percentage: 6 },
  { department: 'Design & Creative', tokens: 6000000, percentage: 4 },
  { department: 'Other Departments', tokens: 5720400, percentage: 4 }
];
