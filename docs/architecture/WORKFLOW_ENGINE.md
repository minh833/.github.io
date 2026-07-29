# AGI Company OS — Visual Workflow Engine & Dynamic Branching

**Version**: 2.6.0-enterprise  
**Protocol Classification**: DAG Workflow & Dynamic Execution Engine Specification  
**Execution Backend**: Distributed Saga Coordinator & Kafka Task Queue

---

## 1. Visual Workflow Node Catalog

The Visual Workflow Builder (`InfiniteCanvasApp.tsx` & `WorkflowEngine.ts`) supports 9 node execution types:

1. `TRIGGER`: Webhook, Jira ticket, PRD submission, or recurring cron schedule trigger.
2. `AGENT_TASK`: Delegates an instruction prompt to a specific autonomous AI agent ID (`agent-fe-lead-01`, etc.).
3. `CONDITIONAL`: Evaluates Boolean expressions (`metrics.peerReviewScore >= 95`) to select graph branches.
4. `PARALLEL_BRANCH`: Spawns multiple concurrent worker threads across department squads.
5. `HUMAN_APPROVAL`: Pauses workflow execution for cryptographic executive signoff (VP of Eng / COO / Legal).
6. `MERGE_RESULT`: Convergence join gate requiring all incoming parallel paths to succeed before proceeding.
7. `API_CALL`: Makes synchronous REST or gRPC calls to internal microservices (`secrets-manager-service`, etc.).
8. `LOOP`: Iterates over arrays of subtasks or test suites until convergence.
9. `RETRY_BLOCK`: Encloses risky operations with exponential backoff retry rules (`maxRetries: 3`).

---

## 2. Dynamic Reasoning Branching & Human-in-the-Loop Gate

```
                  +-----------------------------------+
                  |         TRIGGER / INPUT           |
                  +-----------------------------------+
                                    |
                                    v
                  +-----------------------------------+
                  |  AGENT TASK: ARCHITECTURE REVIEW  |
                  |  Assigned to: Chief Architect     |
                  +-----------------------------------+
                                    |
                                    v
                  +-----------------------------------+
                  |       CONDITIONAL EVALUATION      |
                  |     metrics.peerReviewScore >= 95 |
                  +-----------------------------------+
                    /                               \
         (Score >= 95)                           (Score < 95)
                /                                     \
               v                                       v
  +-------------------------+             +-------------------------+
  |  PARALLEL IMPLEMENT     |             |  RETRY / ARCH REVISION  |
  |  (Frontend + Backend)   |             |  Send feedback to CTO   |
  +-------------------------+             +-------------------------+
               \                                       /
                +------------------+------------------+
                                   |
                                   v
                  +-----------------------------------+
                  |      HUMAN APPROVAL SIGNOFF       |
                  |  Required: VP of Eng / Legal Gate |
                  +-----------------------------------+
                                   |
                                   v
                  +-----------------------------------+
                  |    CANARY KUBERNETES DEPLOYMENT   |
                  +-----------------------------------+
```

### 2.1 Exponential Backoff Retry Policy
If any microservice or LLM provider call fails inside a `RETRY_BLOCK`, the Workflow Engine retries with exponential backoff:
$$\text{Delay}_n = \min(\text{MaxDelay}, \text{InitialDelay} \times 2^n) + \text{Jitter}$$
Where $\text{InitialDelay} = 100\text{ms}$, $\text{MaxDelay} = 5000\text{ms}$, and $\text{Jitter}$ is a random uniform offset between 0 and 50ms to prevent thundering herd collisions.
