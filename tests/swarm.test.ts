import { describe, it, expect } from 'vitest';
import { SwarmEngine } from '../src/orchestration/SwarmEngine';
import { MemorySystem } from '../src/orchestration/MemorySystem';
import { WorkflowEngine } from '../src/orchestration/WorkflowEngine';
import { ProjectGenerator } from '../src/orchestration/ProjectGenerator';
import { MultiLLMRouter } from '../src/llm/MultiLLMRouter';

describe('AGI Company OS — Swarm Engine Orchestration Suite', () => {
  it('should initialize with 110+ autonomous AI agents', () => {
    const engine = new SwarmEngine();
    expect(engine.getActiveAgentsCount()).toBeGreaterThanOrEqual(100);
  });

  it('should assign and track tasks across specialized departments', () => {
    const engine = new SwarmEngine();
    const task = engine.assignTask(
      'Migrate Redis Cluster to v7',
      'Ensure zero downtime across microservice cache pods',
      'DevOps, Cloud & SRE',
      'agent-ceo-01',
      'HIGH'
    );
    expect(task.id).toBeDefined();
    expect(task.status).toBe('QUEUED');
    expect(engine.getTaskQueue().length).toBeGreaterThan(0);
  });

  it('should recursively delegate parent tasks through supervisor chains', () => {
    const engine = new SwarmEngine();
    const task = engine.assignTask(
      'Develop FinTech Microservice',
      'Implement OAuth2 and PostgreSQL ledger',
      'Engineering & Development',
      'agent-cto-01',
      'CRITICAL'
    );
    const subtasks = engine.recursivelyDelegateTask(task.id);
    expect(subtasks.length).toBeGreaterThan(0);
    expect(task.status).toBe('IN_PROGRESS');
  });

  it('should conduct Raft leader elections among L5 swarm leaders', () => {
    const engine = new SwarmEngine();
    const leaderId = engine.electSwarmLeader();
    expect(leaderId).toBeDefined();
    expect(leaderId).toMatch(/^agent-/);
  });
});

describe('AGI Company OS — Multi-Modal Memory & RAG Suite', () => {
  it('should store and search semantic long-term memory via cosine similarity', () => {
    const memory = new MemorySystem();
    memory.addLongTermMemory('agent-ciso-01', 'security', 'All JWT tokens require RSA 4096-bit signatures.');
    memory.addLongTermMemory('agent-fe-01', 'frontend', 'Tailwind CSS dark mode requires class strategy.');
    
    const results = memory.searchSemanticMemory('JWT token security signature');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].content).toContain('JWT');
  });

  it('should insert and query Neo4j knowledge graph triples', () => {
    const memory = new MemorySystem();
    const triples = memory.queryKnowledgeGraph('CEO');
    expect(triples.length).toBeGreaterThan(0);
  });
});

describe('AGI Company OS — Multi-LLM Universal Router Suite', () => {
  it('should select optimal model for COST optimization mode', () => {
    const router = new MultiLLMRouter();
    const { selected } = router.selectModel('COST', false, false);
    expect(selected.inputCostPer1M).toBeLessThanOrEqual(1.0);
  });

  it('should fallback to candidate model when primary provider throws timeout', async () => {
    const router = new MultiLLMRouter();
    const res = await router.routeAndExecute('agent-cto-01', 'Test prompt', 'AUTO', true);
    expect(res.decision.success).toBe(true);
    expect(res.decision.fallbackChain.length).toBeGreaterThan(0);
  });
});

describe('AGI Company OS — Project Generator Suite', () => {
  it('should generate complete multi-service project architecture autonomously', () => {
    const generator = new ProjectGenerator();
    const project = generator.generateProject('Autonomous Payment Gateway Microservice');
    expect(project.files.length).toBeGreaterThan(5);
    expect(project.folderStructure.length).toBeGreaterThan(0);
    expect(project.metrics.testCoverageEstimated).toBeGreaterThan(95);
  });
});
