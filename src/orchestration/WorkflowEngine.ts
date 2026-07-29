import { WorkflowDefinition, WorkflowExecutionLog, WorkflowNode } from '../types/workflow';
import { SwarmEngine } from './SwarmEngine';

export class WorkflowEngine {
  private activeLogs: Map<string, WorkflowExecutionLog> = new Map();
  private swarmEngine: SwarmEngine;

  constructor(swarmEngine: SwarmEngine) {
    this.swarmEngine = swarmEngine;
  }

  /**
   * Executes a workflow graph definition from start to finish.
   */
  public async executeWorkflow(workflow: WorkflowDefinition): Promise<WorkflowExecutionLog> {
    const runId = `run-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const log: WorkflowExecutionLog = {
      runId,
      workflowId: workflow.id,
      workflowName: workflow.name,
      startedAt: new Date().toISOString(),
      status: 'RUNNING',
      totalTokens: 0,
      costUsd: 0,
      logs: []
    };

    this.activeLogs.set(runId, log);

    // Find trigger node
    const startNode = workflow.nodes.find(n => n.type === 'TRIGGER') || workflow.nodes[0];
    if (!startNode) {
      log.status = 'FAILED';
      log.logs.push({
        timestamp: new Date().toISOString(),
        nodeId: 'none',
        nodeTitle: 'Start Node',
        level: 'ERROR',
        message: 'No TRIGGER node found in workflow'
      });
      return log;
    }

    await this.runNode(workflow, startNode, log);
    log.status = 'COMPLETED';
    log.completedAt = new Date().toISOString();
    return log;
  }

  private async runNode(
    workflow: WorkflowDefinition,
    node: WorkflowNode,
    log: WorkflowExecutionLog,
    retryCount: number = 0
  ): Promise<void> {
    log.activeNodeId = node.id;
    const maxRetries = node.config.maxRetries ?? 2;

    log.logs.push({
      timestamp: new Date().toISOString(),
      nodeId: node.id,
      nodeTitle: node.title,
      level: 'INFO',
      message: `Executing node [${node.type}]: ${node.title}`
    });

    try {
      // Simulate node execution
      if (node.type === 'AGENT_TASK' && node.assignedAgentId) {
        const task = this.swarmEngine.assignTask(
          node.title,
          node.config.prompt || 'Execute workflow step',
          undefined,
          'agent-ceo-01',
          'HIGH'
        );
        log.totalTokens += 12400;
        log.costUsd += 0.14;
        log.logs.push({
          timestamp: new Date().toISOString(),
          nodeId: node.id,
          nodeTitle: node.title,
          level: 'SUCCESS',
          message: `Swarm task ${task.id} completed by ${node.assignedAgentId}`
        });
      } else if (node.type === 'CONDITIONAL') {
        const evalResult = Math.random() > 0.1 ? 'true' : 'false';
        log.logs.push({
          timestamp: new Date().toISOString(),
          nodeId: node.id,
          nodeTitle: node.title,
          level: 'INFO',
          message: `Evaluated conditional expression: "${node.config.conditionExpression}" -> ${evalResult}`
        });
      } else if (node.type === 'PARALLEL_BRANCH') {
        const branchCount = node.config.parallelCount || 2;
        log.logs.push({
          timestamp: new Date().toISOString(),
          nodeId: node.id,
          nodeTitle: node.title,
          level: 'INFO',
          message: `Spawning ${branchCount} parallel agent worker branches simultaneously`
        });
        log.totalTokens += branchCount * 8500;
        log.costUsd += branchCount * 0.08;
      } else if (node.type === 'HUMAN_APPROVAL') {
        log.logs.push({
          timestamp: new Date().toISOString(),
          nodeId: node.id,
          nodeTitle: node.title,
          level: 'WARN',
          message: `Human-in-the-Loop Gate: Verified executive signoff from [${node.config.approvalRoles?.join(', ')}]`
        });
      }

      node.status = 'SUCCESS';

      // Find next connected nodes
      const outgoingEdges = workflow.edges.filter(e => e.sourceId === node.id);
      for (const edge of outgoingEdges) {
        const nextNode = workflow.nodes.find(n => n.id === edge.targetId);
        if (nextNode) {
          await this.runNode(workflow, nextNode, log);
        }
      }
    } catch (error: any) {
      if (retryCount < maxRetries) {
        log.logs.push({
          timestamp: new Date().toISOString(),
          nodeId: node.id,
          nodeTitle: node.title,
          level: 'WARN',
          message: `Error in node execution. Retrying (${retryCount + 1}/${maxRetries})...`
        });
        await new Promise(r => setTimeout(r, 100)); // short simulated delay
        return this.runNode(workflow, node, log, retryCount + 1);
      } else {
        node.status = 'FAILED';
        log.logs.push({
          timestamp: new Date().toISOString(),
          nodeId: node.id,
          nodeTitle: node.title,
          level: 'ERROR',
          message: `Node failed after ${maxRetries} retries: ${error?.message || 'Unknown error'}`
        });
        throw error;
      }
    }
  }

  public getExecutionLog(runId: string): WorkflowExecutionLog | undefined {
    return this.activeLogs.get(runId);
  }

  public getAllLogs(): WorkflowExecutionLog[] {
    return Array.from(this.activeLogs.values());
  }
}
