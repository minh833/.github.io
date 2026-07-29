# AGI Company OS — Complete Microservices Architecture Catalog (107 Services)

This catalog defines all 107 distributed microservices across the 14 architectural layers of AGI Company OS. Every service is packaged as an independent container with automated Kubernetes Horizontal Pod Autoscaling (HPA), circuit breaking, and Prometheus monitoring.

---

## 1. Identity & Auth Layer (7 Services)
- `identity-service` (Port 8001): User, agent, and organization SCIM identity governance.
- `auth-service` (Port 8002): JWT access & refresh token minting with FIDO2 WebAuthn support.
- `oauth2-service` (Port 8003): OAuth2 PKCE authorization code exchange for GitHub, Google, Slack, Jira.
- `rbac-policy-service` (Port 8004): Role-Based Access Control hierarchy resolution and Redis caching.
- `abac-engine` (Port 8005): Open Policy Agent (OPA) Rego engine for dynamic zero-trust decisions.
- `sso-federation-service` (Port 8006): SAML 2.0 and OIDC Enterprise SSO for Fortune 500 corporate directories.
- `jwt-validator-service` (Port 8007): Sub-millisecond RSA/ECDSA signature verification and JWKS rotation.

## 2. Gateway & Routing Layer (7 Services)
- `api-gateway-service` (Port 8010): Primary TLS 1.3 termination and leaky-bucket rate limiting ingress gateway.
- `graphql-federation-service` (Port 8011): Apollo Supergraph stitching 100+ microservice GraphQL schemas.
- `websocket-relay-service` (Port 8012): Persistent WebSocket and SSE streaming over Redis Pub/Sub channels.
- `grpc-router-service` (Port 8013): High-throughput gRPC routing mesh for low-latency agent-to-agent RPC calls.
- `ingress-proxy-service` (Port 8014): Envoy edge ingress proxy enforcing Cloudflare WAF and DDoS scrubbing.
- `load-balancer-service` (Port 8015): Adaptive L7 load balancer distributing tasks by pod CPU/GPU load.
- `service-mesh-controller` (Port 8016): Istio/Linkerd service mesh controller injecting mTLS and OpenTelemetry traces.

## 3. Organization & Workspace Layer (7 Services)
- `org-manager-service` (Port 8020): Corporate hierarchy, department, and team CRUD management.
- `workspace-service` (Port 8021): Persistent storage of window layouts, themes, and OS desktop preferences.
- `project-management-service` (Port 8022): Agile sprints, epics, PRDs, and dependency DAG graph tracking.
- `team-collaboration-service` (Port 8023): Virtual agent chat rooms, voice meetings, and quorum voting logs.
- `tenant-isolation-service` (Port 8024): Strict PostgreSQL Row-Level Security (RLS) and namespace isolation.
- `billing-metering-service` (Port 8025): Millisecond-precision token and GPU usage metering in ClickHouse.
- `subscription-management-service` (Port 8026): Enterprise Stripe billing tiers, SLA contracts, and feature flags.

## 4. Workflow & Orchestration Layer (8 Services)
- `workflow-engine-service` (Port 8030): Visual DAG workflow execution with conditional branching and loops.
- `task-queue-service` (Port 8031): Kafka and Redis Streams task queue managing millions of queued tasks.
- `cron-scheduler-service` (Port 8032): Distributed cron scheduler with Redis Redlock leader election.
- `saga-coordinator-service` (Port 8033): Compensating transaction Saga coordinator for multi-service consistency.
- `dynamic-branching-service` (Port 8034): Dynamic workflow branching based on AI reasoning outputs.
- `human-in-the-loop-service` (Port 8035): Cryptographic signoff gate pausing workflows for executive approval.
- `swarm-orchestrator-service` (Port 8036): Core orchestration service coordinating 10,000+ AI agents.
- `workflow-versioning-service` (Port 8037): Git-style diffing, versioning, and instant rollback of workflows.

## 5. Multi-Agent Engine Layer (10 Services)
- `agent-registry-service` (Port 8040): Central catalog storing profiles, skills, tools, and cost metrics for 110+ agents.
- `agent-spawner-service` (Port 8041): Ephemeral Kubernetes worker pod spawner and pool manager.
- `agent-memory-sync-service` (Port 8042): Synchronizes conversational short-term context to vector index.
- `leader-election-service` (Port 8043): Raft consensus protocol heartbeat and supervisor leader election.
- `consensus-voting-service` (Port 8044): Supermajority voting engine for code PR and RFC peer review.
- `supervisor-hierarchy-service` (Port 8045): Neo4j graph traversal of chain-of-command delegation trees.
- `agent-retirement-service` (Port 8046): Retires obsolete agent versions and migrates long-term memories.
- `conflict-resolution-service` (Port 8047): Arbitrates corporate disputes between agent departments.
- `agent-self-improvement-service` (Port 8048): Nightly reflection loops optimizing fine-tuning data pairs.
- `swarm-telemetry-service` (Port 8049): Millisecond heartbeat ingestion for live status monitoring.

## 6. Multi-LLM & Inference Layer (10 Services)
- `llm-router-service` (Port 8050): Universal multi-LLM router across 14 providers with fallback cascades.
- `prompt-versioning-service` (Port 8051): Versioned prompt library, Few-Shot examples, and A/B templates.
- `fallback-cascade-service` (Port 8052): Continuous provider API health monitoring and instant retry fallback.
- `token-budget-service` (Port 8053): Token-bucket rate limiter enforcing daily spend caps in USD.
- `model-benchmarking-service` (Port 8054): Continuous SWE-bench and latency benchmarking across models.
- `inference-cache-service` (Port 8055): Cosine similarity response cache saving up to 40% in token spend.
- `streaming-proxy-service` (Port 8056): Zero-buffering Server-Sent Events (SSE) token stream proxy.
- `embedding-generation-service` (Port 8057): High-dimensional vector embedding generation (1536d / 3072d).
- `local-llm-orchestrator` (Port 8058): On-premise GPU cluster manager running DeepSeek-R1 and Qwen.
- `reasoning-verifier-service` (Port 8059): Step-by-step chain-of-thought verification and majority voting.

## 7. Memory & RAG Layer (8 Services)
- `vector-db-service` (Port 8060): Milvus HNSW vector database for sub-10ms semantic similarity search.
- `knowledge-graph-service` (Port 8061): Neo4j graph database storing enterprise entity relationships.
- `semantic-search-service` (Port 8062): Hybrid Reciprocal Rank Fusion (RRF) combining BM25 and vector search.
- `rag-retrieval-service` (Port 8063): Context chunk re-ranking and deduplication engine.
- `conversation-memory-service` (Port 8064): Sliding-window conversational short-term memory in Redis.
- `long-term-memory-service` (Port 8065): Permanent episodic memory consolidation and GDPR deletion.
- `shared-agent-memory-service` (Port 8066): Global enterprise-wide memory accessible across all agents.
- `document-chunking-service` (Port 8067): AST-aware and semantic sentence-boundary document chunking.

## 8. Tool & Sandbox Execution Layer (8 Services)
- `sandbox-execution-service` (Port 8070): Firecracker micro-VM isolated code execution sandbox.
- `plugin-marketplace-service` (Port 8071): Tool OpenAPI schema verification and permission grants.
- `code-execution-runtime` (Port 8072): Sub-500ms multi-language REPL runtime (TypeScript, Go, Rust, Python).
- `api-tool-proxy-service` (Port 8073): Parameter sanitization and Key Vault credential injection proxy.
- `terminal-sandbox-service` (Port 8074): Interactive PTY terminal multiplexing with command blocklists.
- `web-browser-tool-service` (Port 8075): Headless Chromium browser rendering and accessibility tree scraping.
- `git-integration-service` (Port 8076): Automated branch creation, GPG commit signing, and PR opening.
- `filesystem-sandbox-service` (Port 8077): Virtual POSIX filesystem backed by S3 with file locking.

## 9. Media & Generative AI Layer (7 Services)
- `image-generation-service` (Port 8080): Text-to-image and SVG diagram generation (Stable Diffusion / DALL-E 3).
- `video-synthesis-service` (Port 8081): Animated workflow video recording and FFmpeg transcoding.
- `voice-tts-service` (Port 8082): Sub-200ms streaming speech synthesis for agent narration.
- `speech-recognition-service` (Port 8083): Whisper-large-v3 streaming audio transcription and diarization.
- `ocr-document-service` (Port 8084): Table and diagram OCR extraction from scanned PDFs and whiteboards.
- `translation-service` (Port 8085): Context-aware technical translation across 50+ languages.
- `audio-processing-service` (Port 8086): Real-time acoustic echo cancellation and volume normalization.

## 10. Collaboration & Realtime Layer (7 Services)
- `realtime-collaboration` (Port 8090): Yjs CRDT real-time multi-cursor editing of code and canvases.
- `chat-messaging-service` (Port 8091): Markdown messaging, threads, and `@mention` routing.
- `video-signaling-service` (Port 8092): WebRTC SDP offer/answer signaling and TURN server orchestration.
- `notification-service` (Port 8093): Omnichannel delivery of desktop toasts, Slack alerts, and webhooks.
- `email-delivery-service` (Port 8094): DKIM/SPF authenticated email sending via SES/SMTP.
- `sms-gateway-service` (Port 8095): High-priority SMS critical alert dispatch via Twilio.
- `presence-service` (Port 8096): Sub-second agent and user online/idle/thinking heartbeat tracking.

## 11. Storage & Document Layer (7 Services)
- `object-storage-service` (Port 8100): S3-compatible cloud object storage with SHA-256 deduplication.
- `document-indexing-service` (Port 8101): Full-text Elasticsearch indexing of PRDs, RFCs, and code.
- `version-control-service` (Port 8102): Internal Git bare repository hosting with branch protection rules.
- `metadata-catalog-service` (Port 8103): Centralized catalog of schemas, APIs, and dataset owners.
- `media-asset-management` (Port 8104): Organization, thumbnailing, and EXIF extraction for media files.
- `file-cache-service` (Port 8105): Distributed in-memory LRU file block cache with 99.2% hit rate.
- `archive-vault-service` (Port 8106): WORM compliance archiving with 7-year regulatory retention locks.

## 12. Data & Analytics Layer (7 Services)
- `telemetry-ingestion-service` (Port 8110): High-throughput OpenTelemetry OTLP trace and metric ingest.
- `analytics-aggregation` (Port 8111): Materialized view processing in ClickHouse for live dashboards.
- `audit-log-service` (Port 8112): Cryptographically chained immutable audit log of all system actions.
- `event-bus-service` (Port 8113): Kafka MSK topic auto-creation and Avro schema registry coordinator.
- `metric-timeseries-service` (Port 8114): Prometheus / Thanos long-term metric storage with downsampling.
- `cost-attribution-service` (Port 8115): FinOps unit cost attribution by department, project, and agent.
- `anomaly-detection-service` (Port 8116): 3-sigma statistical anomaly detection for token and latency spikes.

## 13. Security & Compliance Layer (7 Services)
- `secrets-manager-service` (Port 8120): HashiCorp Vault envelope encryption and short-lived DB credentials.
- `zero-trust-firewall` (Port 8121): Internal service-to-service micro-segmentation and mTLS firewall.
- `threat-detection-service` (Port 8122): Real-time SIEM rule matching and prompt injection signature defense.
- `gdpr-compliance-service` (Port 8123): Automated Right-to-be-Forgotten multi-database PII scrub jobs.
- `dlp-scanning-service` (Port 8124): Prompt regex/ML scanning preventing SSN/API key leakage.
- `soc2-audit-reporter` (Port 8125): Continuous SOC2 Type II control verification and report generation.
- `vulnerability-scanner-service` (Port 8126): Daily Trivy/Snyk CVE scanning of container images and packages.

## 14. Quality & Testing Layer (7 Services)
- `chaos-injection-service` (Port 8130): Controlled Kubernetes pod termination and latency experiments.
- `e2e-test-runner-service` (Port 8131): Parallel Playwright and Vitest regression execution across 50+ workers.
- `load-simulation-service` (Port 8132): Distributed k6 load generator simulating 100,000 concurrent requests.
- `quality-scoring-service` (Port 8133): Composite 0-100 quality scoring engine gating production releases.
- `benchmark-validator` (Port 8134): SWE-bench and HumanEval benchmark execution for AI model upgrades.
- `continuous-profiling-service` (Port 8135): Production CPU flamegraph and heap profiling (<1% overhead).
- `synthetic-monitoring-service` (Port 8136): Multi-region synthetic canary transactions every 60 seconds.
