import React, { useState } from 'react';
import { Badge } from '../common/Badge';

const DOCS_CATALOG = [
  {
    id: 'sys-arch',
    title: '1. System Architecture & Distributed Microservices (107 Services)',
    category: 'Architecture',
    content: `# AGI Company OS — System Architecture & Distributed Microservices

## Executive Summary
AGI Company OS is a distributed microservices platform where 110+ specialized AI agents collaborate autonomously to operate as a full-scale software engineering company.

## Architectural Layers (14 Layers | 107 Services)
1. **Identity & Auth Layer**: Identity, Auth, OAuth2, RBAC, ABAC, SSO, JWT Validator (7 services)
2. **Gateway & Routing Layer**: API Gateway, GraphQL Federation, WebSocket Relay, gRPC Router, Ingress Proxy, Load Balancer, Service Mesh (7 services)
3. **Organization & Workspace Layer**: Org Manager, Workspace, Project Management, Team Collaboration, Tenant Isolation, FinOps Billing, Subscription (7 services)
4. **Workflow & Orchestration Layer**: Workflow Engine, Task Queue, Cron Scheduler, Saga Coordinator, Dynamic Branching, Human-in-the-Loop, Swarm Orchestrator, Versioning (8 services)
5. **Multi-Agent Engine Layer**: Agent Registry, Spawner, Memory Sync, Raft Leader Election, Consensus Voting, Supervisor Hierarchy, Retirement, Conflict Resolution, Self-Improvement, Swarm Telemetry (10 services)
6. **Multi-LLM & Inference Layer**: LLM Router, Prompt Library, Fallback Cascade, Token Budget, Benchmarking, Semantic Cache, Streaming SSE Proxy, Embeddings, Local Ollama/vLLM, Reasoning Verifier (10 services)
7. **Memory & RAG Layer**: Milvus Vector DB, Neo4j Knowledge Graph, Semantic Search, RAG Retrieval, Short-Term Memory, Long-Term Memory, Shared Company Memory, Document Chunking (8 services)
8. **Tool & Sandbox Execution Layer**: Secure Sandbox, Plugin Marketplace, Code Runtime, API Tool Proxy, Terminal Sandbox, Headless Browser, Git Integration, Virtual FS (8 services)
9. **Media & Generative AI Layer**: Image Generation, Video Synthesis, Voice TTS, Speech STT, OCR Document, Multilingual Translation, Audio Processing (7 services)
10. **Collaboration & Realtime Layer**: CRDT Sync, Agent Chat, WebRTC Video, Notification, Email Relay, SMS Gateway, Presence (7 services)
11. **Storage & Document Layer**: Object Storage (S3), Document Indexer, Internal Git VC, Metadata Catalog, Media Asset Mgmt, File Cache, WORM Archive (7 services)
12. **Data & Analytics Layer**: Telemetry Ingest, Analytics Aggregation, Immutable Audit Log, Kafka Event Bus, Prometheus Timeseries, Cost Attribution, Anomaly Detection (7 services)
13. **Security & Compliance Layer**: Secrets Vault, Zero-Trust Firewall, Threat Detection SIEM, GDPR Compliance, DLP Scanning, SOC2 Auditor, Trivy CVE Scanner (7 services)
14. **Quality & Testing Layer**: Chaos Injection, Distributed E2E Runner, k6 Load Simulator, Quality Scoring, Benchmark Validator, Continuous Profiling, Synthetic Monitoring (7 services)

## Inter-Service Communication
- **Synchronous**: REST (OpenAPI 3.1) and GraphQL Federation (Apollo Supergraph)
- **Asynchronous**: Kafka (MSK Cluster) and Redis Streams (Pub/Sub)
- **RPC**: gRPC over mutual TLS (mTLS) for low-latency agent-to-agent calls
`
  },
  {
    id: 'swarm-orchestration',
    title: '2. 10,000+ Agent Swarm Orchestration & Raft Consensus',
    category: 'Orchestration',
    content: `# 10,000+ AI Agent Orchestration & Raft Consensus Protocol

## 1. Corporate Hierarchy & Chain of Command
AGI Company OS implements a 5-level autonomy hierarchy:
- **L5 Swarm Leader**: CEO & CTO Agents (Enterprise strategy, capital allocation, cluster governance)
- **L4 Autonomous Director**: C-level & VP Agents (Departmental OKRs, squad direction, PRD signoff)
- **L3 Delegated Lead**: Lead Engineers & Directors (Architecture design, regression suites, cloud topology)
- **L2 Monitored Specialist**: Senior Engineers, Designers, Auditors (Subtask execution, peer review)
- **L1 Assisted Worker**: Ephemeral swarm workers (Parallel microservice tasks, schema migrations)

## 2. Raft Leader Election & Quorum Voting
If a leader agent becomes unreachable or partitioned, the swarm automatically initiates a Raft leader election among eligible L4/L5 agents. All major code PRs and RFCs require a peer consensus vote with an average quality score >= 90/100 and zero vetoes from CISO or Legal agents.
`
  },
  {
    id: 'multi-llm',
    title: '3. Multi-LLM Universal Router & Fallback Cascade',
    category: 'AI Routing',
    content: `# Multi-LLM Universal Router Specification

## 1. Supported Providers (14 Engines)
- **Cloud Flagships**: OpenAI GPT-4o, Anthropic Claude 3.5 Sonnet, Google Gemini 1.5 Pro, xAI Grok-2
- **Open-Weight & Deep Reasoning**: DeepSeek-R1 (671B), Qwen 2.5 (72B), Meta Llama 3.3 (70B), Mistral Large 2
- **Specialized Engines**: Perplexity Sonar Online, Cohere Command R+
- **On-Premise Local**: Ollama / vLLM GPU clusters running local quantized models

## 2. Routing Algorithm
The Universal Router evaluates incoming prompt metadata (token count, required capabilities, tenant tier) and routes based on 4 optimization modes:
- **COST**: Routes to lowest unit cost per million tokens ($0.00 on-premise local models where appropriate).
- **LATENCY**: Routes to sub-200ms models for real-time interactive tasks.
- **QUALITY**: Routes to top benchmarked reasoning flagships for architecture and security audits.
- **AUTO**: Dynamically calculates optimal Pareto frontier between quality score and token cost.
`
  },
  {
    id: 'memory-rag',
    title: '4. AI Memory System, Milvus Vector DB & Knowledge Graph',
    category: 'Memory & RAG',
    content: `# Multi-Modal AI Memory System & RAG

## 1. Four-Tier Memory Hierarchy
1. **Short-Term Conversational Memory**: Redis Cluster sliding windows (max 50 recent turns per agent).
2. **Long-Term Vector Memory**: Milvus HNSW index storing 1536-dimensional semantic embeddings.
3. **Enterprise Knowledge Graph**: Neo4j directed graph storing entity relationships (e.g. \`[agent-ceo-01] -[MANAGES]-> [Executive Suite]\`).
4. **Shared Company Memory**: Global broadcast memory accessible by all 110+ agents instantly.

## 2. RAG Context Assembly
When an agent is assigned a task, the Memory System executes a hybrid search:
- **Dense Vector Search**: Top-K cosine similarity matches from Milvus.
- **Sparse Keyword Search**: BM25 keyword matching via Elasticsearch.
- **Graph Traversal**: 2-hop entity relationship extraction from Neo4j.
`
  },
  {
    id: 'workflow-engine-doc',
    title: '5. Visual Workflow Engine & Dynamic Branching',
    category: 'Workflows',
    content: `# Visual Workflow Engine & Dynamic Branching

## 1. Node Types
- **TRIGGER**: Initiates workflows via webhook, cron schedule, or UI button.
- **AGENT_TASK**: Assigns subtask to specific autonomous AI agent.
- **CONDITIONAL**: Evaluates expressions to dynamically branch execution paths.
- **PARALLEL_BRANCH**: Spawns multiple concurrent worker threads.
- **HUMAN_APPROVAL**: Pauses execution for executive signoff.
- **MERGE_RESULT**: Convergence gate requiring all parallel tasks to succeed.

## 2. Execution Resilience
All workflow runs are journaled in PostgreSQL with automated retry blocks (exponential backoff) and dead-letter queue fallbacks.
`
  },
  {
    id: 'sec-compliance-doc',
    title: '6. Zero-Trust Security, SOC2 Type II & GDPR Compliance',
    category: 'Security',
    content: `# Enterprise Security & Compliance Specifications

## 1. Zero-Trust Architecture
- **Mutual TLS (mTLS 1.3)**: Spiffe/Spire cryptographic workload identity attestation for all microservice traffic.
- **RBAC & ABAC Engine**: OPA (Open Policy Agent) Rego policies evaluating time, IP, and tenant constraints.
- **Secrets Vault**: HashiCorp Vault envelope encryption at rest (AES-256-GCM) with 90-day automated key rotation.

## 2. Compliance Governance
- **SOC2 Type II**: Continuous immutable WORM (Write-Once-Read-Many) audit logging of all system actions.
- **GDPR**: Automated Right-to-be-Forgotten PII purging across all databases.
- **Trivy / Snyk CVE Scanning**: Daily vulnerability scans of Docker container base images and npm dependencies.
`
  }
];

export const DocsViewerApp: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState(DOCS_CATALOG[0]);

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-os-border bg-os-slate/80">
        <div>
          <h2 className="text-lg font-bold text-white">AGI Company OS — Production Architecture Library</h2>
          <p className="text-xs text-gray-400">
            Comprehensive technical documentation, API contracts, sequence specifications & RFC library
          </p>
        </div>
        <Badge variant="blue">{DOCS_CATALOG.length} Architecture Guides</Badge>
      </div>

      {/* Main Split */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left TOC */}
        <div className="w-80 border-r border-os-border bg-os-card overflow-y-auto p-3 space-y-2">
          <div className="text-[11px] text-gray-500 uppercase font-semibold mb-2 px-2">Table of Contents</div>
          {DOCS_CATALOG.map(doc => {
            const isSelected = selectedDoc.id === doc.id;
            return (
              <button
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col gap-1 ${
                  isSelected
                    ? 'bg-blue-600/30 border-blue-600 text-white shadow-lg'
                    : 'bg-gray-900/40 border-gray-800 hover:border-gray-700 text-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs line-clamp-1">{doc.title}</span>
                </div>
                <div className="text-[10px] text-gray-400 font-mono">{doc.category}</div>
              </button>
            );
          })}
        </div>

        {/* Right Reader */}
        <div className="flex-1 overflow-y-auto p-8 bg-gray-950 font-mono text-xs text-gray-200 leading-relaxed">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="pb-4 border-b border-gray-800 flex items-center justify-between">
              <Badge variant="emerald" size="md">{selectedDoc.category}</Badge>
              <span className="text-gray-500 text-[11px]">Last Updated: 2026-07-29 (UTC)</span>
            </div>
            <div className="whitespace-pre-wrap leading-relaxed">
              {selectedDoc.content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
