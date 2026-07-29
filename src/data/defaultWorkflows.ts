import { WorkflowDefinition } from '../types/workflow';

export const DEFAULT_WORKFLOWS: WorkflowDefinition[] = [
  {
    id: 'workflow-software-release-01',
    name: 'Autonomous End-to-End Software Release',
    description: 'Fully autonomous software delivery pipeline: PRD -> Architecture RFC -> Code -> Security Scan -> QA Regression -> Zero-Downtime Canary Deployment.',
    category: 'Engineering',
    version: '1.4.0',
    createdAt: '2026-07-01T08:00:00Z',
    updatedAt: '2026-07-29T04:00:00Z',
    nodes: [
      {
        id: 'node-trigger-01',
        type: 'TRIGGER',
        title: 'Feature Request Trigger',
        subtitle: 'Webhook from Jira / PRD submission',
        x: 60,
        y: 200,
        config: { prompt: 'Receive and validate new PRD input schema' },
        status: 'SUCCESS',
        lastRunMs: 120
      },
      {
        id: 'node-pm-01',
        type: 'AGENT_TASK',
        title: 'PRD Acceptance Audit',
        subtitle: 'Assigned to: Product Manager Agent',
        x: 320,
        y: 200,
        assignedAgentId: 'agent-pm-01',
        config: { prompt: 'Validate user stories and acceptance criteria. Flag any ambiguity.' },
        status: 'SUCCESS',
        lastRunMs: 450
      },
      {
        id: 'node-arch-01',
        type: 'AGENT_TASK',
        title: 'Architecture & RFC Design',
        subtitle: 'Assigned to: Chief Architect Agent',
        x: 580,
        y: 200,
        assignedAgentId: 'agent-chief-arch-01',
        config: { prompt: 'Design API schemas, database migrations, and event topics.' },
        status: 'SUCCESS',
        lastRunMs: 620
      },
      {
        id: 'node-cond-01',
        type: 'CONDITIONAL',
        title: 'Architecture RFC Approval?',
        subtitle: 'Automated consensus check',
        x: 840,
        y: 200,
        config: { conditionExpression: 'metrics.peerReviewScore >= 95' },
        status: 'SUCCESS',
        lastRunMs: 50
      },
      {
        id: 'node-code-parallel',
        type: 'PARALLEL_BRANCH',
        title: 'Parallel Swarm Implementation',
        subtitle: 'Frontend + Backend + DB Migrations',
        x: 1100,
        y: 200,
        config: { parallelCount: 3 },
        status: 'SUCCESS',
        lastRunMs: 1840
      },
      {
        id: 'node-sec-scan',
        type: 'AGENT_TASK',
        title: 'Security PenTest & Vulnerability Audit',
        subtitle: 'Assigned to: CISO Agent & PenTest Swarm',
        x: 1360,
        y: 120,
        assignedAgentId: 'agent-ciso-01',
        config: { prompt: 'Audit code for SQLi, XSS, SSRF, JWT scope leakage, and CVEs.' },
        status: 'SUCCESS',
        lastRunMs: 510
      },
      {
        id: 'node-qa-test',
        type: 'AGENT_TASK',
        title: 'E2E Regression & Load Test',
        subtitle: 'Assigned to: QA Lead & k6 Performance Agent',
        x: 1360,
        y: 280,
        assignedAgentId: 'agent-qa-lead-01',
        config: { prompt: 'Execute Vitest unit tests and Playwright E2E suites.' },
        status: 'SUCCESS',
        lastRunMs: 890
      },
      {
        id: 'node-merge-results',
        type: 'MERGE_RESULT',
        title: 'Quality & Security Convergence Gate',
        subtitle: '100% Test Pass & Zero High CVEs Required',
        x: 1620,
        y: 200,
        config: { requiredOutputSchema: '{"securityPassed": true, "qaPassed": true}' },
        status: 'SUCCESS',
        lastRunMs: 95
      },
      {
        id: 'node-human-approve',
        type: 'HUMAN_APPROVAL',
        title: 'Executive Signoff Gate',
        subtitle: 'VP of Engineering / COO approval',
        x: 1880,
        y: 200,
        config: { approvalRoles: ['VP of Engineering', 'COO'] },
        status: 'SUCCESS',
        lastRunMs: 2400
      },
      {
        id: 'node-deploy',
        type: 'AGENT_TASK',
        title: 'Kubernetes Canary Deployment',
        subtitle: 'Assigned to: Cloud Architect & SRE Agent',
        x: 2140,
        y: 200,
        assignedAgentId: 'agent-cloud-arch-01',
        config: { prompt: 'Execute Helm canary rollout (10% -> 50% -> 100%) with automated rollback.' },
        status: 'SUCCESS',
        lastRunMs: 1200
      }
    ],
    edges: [
      { id: 'e1', sourceId: 'node-trigger-01', targetId: 'node-pm-01' },
      { id: 'e2', sourceId: 'node-pm-01', targetId: 'node-arch-01' },
      { id: 'e3', sourceId: 'node-arch-01', targetId: 'node-cond-01' },
      { id: 'e4', sourceId: 'node-cond-01', targetId: 'node-code-parallel', conditionValue: 'true' },
      { id: 'e5', sourceId: 'node-code-parallel', targetId: 'node-sec-scan' },
      { id: 'e6', sourceId: 'node-code-parallel', targetId: 'node-qa-test' },
      { id: 'e7', sourceId: 'node-sec-scan', targetId: 'node-merge-results' },
      { id: 'e8', sourceId: 'node-qa-test', targetId: 'node-merge-results' },
      { id: 'e9', sourceId: 'node-merge-results', targetId: 'node-human-approve' },
      { id: 'e10', sourceId: 'node-human-approve', targetId: 'node-deploy' }
    ],
    executionMetrics: {
      totalRuns: 428,
      successRate: 99.3,
      avgDurationSec: 142,
      totalCostUsd: 14.20
    }
  },
  {
    id: 'workflow-security-incident-01',
    name: 'Zero-Trust Security Incident Defense & Auto-Remediation',
    description: 'Autonomous security triage workflow: detects anomaly -> isolates container -> rotates JWT keys -> patches CVE -> audits SOC2 logs.',
    category: 'Security',
    version: '2.1.0',
    createdAt: '2026-07-10T12:00:00Z',
    updatedAt: '2026-07-28T18:00:00Z',
    nodes: [
      {
        id: 'node-sec-trig',
        type: 'TRIGGER',
        title: 'SIEM Threat Detection Alert',
        subtitle: 'Event: Suspicious API Token Usage',
        x: 80,
        y: 200,
        config: { prompt: 'Ingest SIEM threat alert payload from Kafka' },
        status: 'SUCCESS',
        lastRunMs: 40
      },
      {
        id: 'node-ciso-triage',
        type: 'AGENT_TASK',
        title: 'CISO Autonomous Threat Triage',
        subtitle: 'Assigned to: CISO Agent',
        x: 340,
        y: 200,
        assignedAgentId: 'agent-ciso-01',
        config: { prompt: 'Evaluate severity score and inspect JWT token origin.' },
        status: 'SUCCESS',
        lastRunMs: 180
      },
      {
        id: 'node-sec-cond',
        type: 'CONDITIONAL',
        title: 'Is Threat Confirmed?',
        subtitle: 'Confidence score >= 0.95',
        x: 600,
        y: 200,
        config: { conditionExpression: 'payload.threatScore >= 0.95' },
        status: 'SUCCESS',
        lastRunMs: 30
      },
      {
        id: 'node-isolate-k8s',
        type: 'API_CALL',
        title: 'Isolate Vulnerable K8s Pod',
        subtitle: 'Service: zero-trust-firewall',
        x: 860,
        y: 120,
        config: { prompt: 'Apply NetworkPolicy to isolate pod traffic' },
        status: 'SUCCESS',
        lastRunMs: 110
      },
      {
        id: 'node-rotate-keys',
        type: 'API_CALL',
        title: 'Rotate Key Vault Secrets',
        subtitle: 'Service: secrets-manager-service',
        x: 860,
        y: 280,
        config: { prompt: 'Revoke compromised JWT and rotate JWKS keys' },
        status: 'SUCCESS',
        lastRunMs: 140
      },
      {
        id: 'node-sec-merge',
        type: 'MERGE_RESULT',
        title: 'Containment Verified',
        subtitle: 'Network isolated & keys rotated',
        x: 1120,
        y: 200,
        config: {},
        status: 'SUCCESS',
        lastRunMs: 50
      },
      {
        id: 'node-soc2-log',
        type: 'AGENT_TASK',
        title: 'Generate SOC2 Audit Incident Report',
        subtitle: 'Assigned to: SOC2 Auditor Agent',
        x: 1380,
        y: 200,
        assignedAgentId: 'agent-compliance-01',
        config: { prompt: 'Archive immutable forensic evidence to WORM storage' },
        status: 'SUCCESS',
        lastRunMs: 310
      }
    ],
    edges: [
      { id: 'se1', sourceId: 'node-sec-trig', targetId: 'node-ciso-triage' },
      { id: 'se2', sourceId: 'node-ciso-triage', targetId: 'node-sec-cond' },
      { id: 'se3', sourceId: 'node-sec-cond', targetId: 'node-isolate-k8s', conditionValue: 'true' },
      { id: 'se4', sourceId: 'node-sec-cond', targetId: 'node-rotate-keys', conditionValue: 'true' },
      { id: 'se5', sourceId: 'node-isolate-k8s', targetId: 'node-sec-merge' },
      { id: 'se6', sourceId: 'node-rotate-keys', targetId: 'node-sec-merge' },
      { id: 'se7', sourceId: 'node-sec-merge', targetId: 'node-soc2-log' }
    ],
    executionMetrics: {
      totalRuns: 89,
      successRate: 100,
      avgDurationSec: 18,
      totalCostUsd: 3.10
    }
  },
  {
    id: 'workflow-finops-optimization-01',
    name: 'Autonomous FinOps Cost Auditing & Budget Optimization',
    description: 'Monitors real-time GPU/Token expenditure, detects wasteful loops, re-routes low-risk prompts to local Ollama/DeepSeek models, and alerts CFO.',
    category: 'Executive',
    version: '1.2.0',
    createdAt: '2026-07-15T09:00:00Z',
    updatedAt: '2026-07-29T02:00:00Z',
    nodes: [
      {
        id: 'node-finops-trig',
        type: 'TRIGGER',
        title: 'Hourly FinOps Billing Cron',
        subtitle: 'Cron: 0 * * * *',
        x: 80,
        y: 200,
        config: { prompt: 'Scrape ClickHouse token and GPU spend ledger' },
        status: 'SUCCESS',
        lastRunMs: 60
      },
      {
        id: 'node-cfo-audit',
        type: 'AGENT_TASK',
        title: 'CFO Unit Economics Analysis',
        subtitle: 'Assigned to: CFO Agent',
        x: 360,
        y: 200,
        assignedAgentId: 'agent-cfo-01',
        config: { prompt: 'Identify agents exceeding $5/hr budget threshold' },
        status: 'SUCCESS',
        lastRunMs: 220
      },
      {
        id: 'node-fin-cond',
        type: 'CONDITIONAL',
        title: 'Is Spend Exceeding Target?',
        subtitle: 'Hourly budget > $25.00',
        x: 640,
        y: 200,
        config: { conditionExpression: 'metrics.hourlyCostUsd > 25.0' },
        status: 'SUCCESS',
        lastRunMs: 40
      },
      {
        id: 'node-reroute-ollama',
        type: 'API_CALL',
        title: 'Re-route Low-Risk Tasks to Local Ollama/DeepSeek',
        subtitle: 'Service: llm-router-service',
        x: 920,
        y: 200,
        config: { prompt: 'Set default routing policy to Local LLM for L1/L2 tasks' },
        status: 'SUCCESS',
        lastRunMs: 150
      }
    ],
    edges: [
      { id: 'fe1', sourceId: 'node-finops-trig', targetId: 'node-cfo-audit' },
      { id: 'fe2', sourceId: 'node-cfo-audit', targetId: 'node-fin-cond' },
      { id: 'fe3', sourceId: 'node-fin-cond', targetId: 'node-reroute-ollama', conditionValue: 'true' }
    ],
    executionMetrics: {
      totalRuns: 720,
      successRate: 99.8,
      avgDurationSec: 12,
      totalCostUsd: 1.80
    }
  }
];
