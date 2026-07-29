# AGI Company OS — Multi-Modal AI Memory System & RAG

**Version**: 2.6.0-enterprise  
**Protocol Classification**: Distributed Semantic Memory & Graph Retrieval Specification  
**Vector Database**: Milvus HNSW Index (1536d / 3072d)  
**Graph Database**: Neo4j Enterprise Cypher Engine

---

## 1. Four-Tier AI Memory Hierarchy

To prevent conversational forgetting while keeping context window token consumption minimal, AGI Company OS implements a 4-tier memory architecture:

```
+-----------------------------------------------------------------------------------------------+
|                        1. SHORT-TERM CONVERSATIONAL MEMORY (REDIS)                           |
|       - Sliding window of max 50 recent chat turns & scratchpad thoughts per agent            |
+-----------------------------------------------------------------------------------------------+
                                                |
                                    (Summarize & Promote)
                                                v
+-----------------------------------------------------------------------------------------------+
|                      2. LONG-TERM EPISODIC VECTOR STORE (MILVUS DB)                           |
|       - HNSW semantic vector index storing historical task solutions & RFC insights           |
+-----------------------------------------------------------------------------------------------+
                                                |
                                      (Extract Triples)
                                                v
+-----------------------------------------------------------------------------------------------+
|                     3. ENTERPRISE KNOWLEDGE GRAPH (NEO4J GRAPH DB)                            |
|       - Directed entity relations: (Subject) -[PREDICATE]-> (Object)                          |
|         e.g., [agent-ceo-01] -[MANAGES]-> [Executive Suite]                                   |
+-----------------------------------------------------------------------------------------------+
                                                |
                                     (Publish to Swarm)
                                                v
+-----------------------------------------------------------------------------------------------+
|                       4. GLOBAL SHARED COMPANY MEMORY (MILVUS / REDIS)                        |
|       - Instant broadcast memory accessible by all 110+ specialized AI agents                 |
+-----------------------------------------------------------------------------------------------+
```

---

## 2. Hybrid RAG Retrieval & Reciprocal Rank Fusion (RRF)

When an agent executes a task, `rag-retrieval-service` (Port 8063) queries both dense vectors and sparse keyword indexes, combining results via **Reciprocal Rank Fusion (RRF)**:

$$\text{RRF\_Score}(d) = \sum_{m \in \{\text{Dense}, \text{Sparse}\}} \frac{1}{k + r_m(d)}$$

Where $k = 60$ is the smoothing parameter and $r_m(d)$ is the ordinal rank of document $d$ in retrieval method $m$.

### 2.1 Semantic Topic Vector Embedding (16-Dim Reference Architecture)
For fast local experimentation and Vitest verification, `MemorySystem.ts` implements a 16-dimensional semantic topic hashing vector normalized to unit L2 norm ($\|v\|_2 = 1$). In production Kubernetes deployments, this is backed by `embedding-generation-service` (Port 8057) producing 1536-dimensional embeddings indexed via HNSW (Hierarchical Navigable Small World) graphs in Milvus.
