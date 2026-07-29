export interface MemoryChunk {
  id: string;
  timestamp: string;
  agentId: string;
  namespace: string;
  content: string;
  embedding: number[]; // Simulated 16d semantic topic vector representation
  metadata: Record<string, any>;
}

export interface KnowledgeGraphTriple {
  subject: string;
  predicate: string;
  object: string;
  confidence: number;
}

export class MemorySystem {
  private shortTermMemory: Map<string, MemoryChunk[]> = new Map(); // Key: agentId
  private longTermVectorStore: MemoryChunk[] = [];
  private knowledgeGraph: KnowledgeGraphTriple[] = [];
  private sharedGlobalMemory: MemoryChunk[] = [];

  constructor() {
    this.seedDefaultKnowledgeGraph();
  }

  private seedDefaultKnowledgeGraph() {
    this.knowledgeGraph.push(
      { subject: 'agent-ceo-01', predicate: 'MANAGES', object: 'Executive Suite', confidence: 1.0 },
      { subject: 'agent-cto-01', predicate: 'SUPERVISES', object: 'Engineering & Development', confidence: 1.0 },
      { subject: 'agent-chief-arch-01', predicate: 'ARCHITECTS', object: 'Distributed Microservices', confidence: 1.0 },
      { subject: 'api-gateway-service', predicate: 'ROUTES_TO', object: 'llm-router-service', confidence: 0.99 },
      { subject: 'llm-router-service', predicate: 'QUERIES', object: 'vector-db-service', confidence: 0.99 },
      { subject: 'agent-qa-lead-01', predicate: 'ENFORCES', object: '>95% Code Coverage SLA', confidence: 1.0 }
    );
  }

  /**
   * Generates a 16-dimensional semantic topic embedding vector for cosine similarity search.
   * Maps keywords to specific topic dimensions and normalizes to L2 unit length.
   */
  private generateSimulatedEmbedding(text: string): number[] {
    const vector = new Array(16).fill(0.1);
    const lower = text.toLowerCase();

    // Semantic topic dimension mapping
    if (lower.includes('jwt') || lower.includes('security') || lower.includes('auth') || lower.includes('token') || lower.includes('crypto')) {
      vector[0] += 5.0;
      vector[1] += 3.0;
    }
    if (lower.includes('frontend') || lower.includes('react') || lower.includes('tailwind') || lower.includes('css') || lower.includes('ui')) {
      vector[2] += 5.0;
      vector[3] += 3.0;
    }
    if (lower.includes('backend') || lower.includes('api') || lower.includes('database') || lower.includes('sql') || lower.includes('node')) {
      vector[4] += 5.0;
      vector[5] += 3.0;
    }
    if (lower.includes('cloud') || lower.includes('k8s') || lower.includes('kubernetes') || lower.includes('docker') || lower.includes('aws')) {
      vector[6] += 5.0;
      vector[7] += 3.0;
    }
    if (lower.includes('ai') || lower.includes('llm') || lower.includes('model') || lower.includes('rag') || lower.includes('vector')) {
      vector[8] += 5.0;
      vector[9] += 3.0;
    }
    if (lower.includes('test') || lower.includes('qa') || lower.includes('vitest') || lower.includes('playwright') || lower.includes('e2e')) {
      vector[10] += 5.0;
      vector[11] += 3.0;
    }

    // Add character variance for uniqueness
    for (let i = 0; i < text.length; i++) {
      vector[i % 16] += (text.charCodeAt(i) % 10) * 0.05;
    }

    // Normalize to unit L2 norm
    const norm = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0)) || 1;
    return vector.map(v => v / norm);
  }

  /**
   * Stores a short-term conversational memory chunk for an agent.
   */
  public addShortTermMemory(agentId: string, content: string, metadata: Record<string, any> = {}): MemoryChunk {
    const chunk: MemoryChunk = {
      id: `mem-st-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      agentId,
      namespace: 'short-term',
      content,
      embedding: this.generateSimulatedEmbedding(content),
      metadata
    };

    if (!this.shortTermMemory.has(agentId)) {
      this.shortTermMemory.set(agentId, []);
    }
    const list = this.shortTermMemory.get(agentId)!;
    list.push(chunk);

    if (list.length > 50) {
      list.shift();
    }

    return chunk;
  }

  /**
   * Promotes a learning or architectural insight to permanent long-term semantic vector memory.
   */
  public addLongTermMemory(agentId: string, namespace: string, content: string, metadata: Record<string, any> = {}): MemoryChunk {
    const chunk: MemoryChunk = {
      id: `mem-lt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      agentId,
      namespace,
      content,
      embedding: this.generateSimulatedEmbedding(content),
      metadata
    };

    this.longTermVectorStore.push(chunk);
    return chunk;
  }

  /**
   * Broadcasts a shared insight to the Global Company Memory so all 110+ agents can retrieve it.
   */
  public broadcastToSharedMemory(agentId: string, content: string, metadata: Record<string, any> = {}): MemoryChunk {
    const chunk: MemoryChunk = {
      id: `mem-sh-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp: new Date().toISOString(),
      agentId,
      namespace: 'global-shared',
      content,
      embedding: this.generateSimulatedEmbedding(content),
      metadata
    };

    this.sharedGlobalMemory.push(chunk);
    return chunk;
  }

  /**
   * Performs semantic similarity search using cosine similarity over the vector database.
   */
  public searchSemanticMemory(query: string, topK: number = 5, namespaceFilter?: string): MemoryChunk[] {
    const queryEmbedding = this.generateSimulatedEmbedding(query);
    const candidatePool = [
      ...this.longTermVectorStore,
      ...this.sharedGlobalMemory
    ].filter(c => !namespaceFilter || c.namespace === namespaceFilter);

    const scored = candidatePool.map(chunk => {
      let dot = 0;
      for (let i = 0; i < queryEmbedding.length; i++) {
        dot += queryEmbedding[i] * chunk.embedding[i];
      }
      return { chunk, score: dot };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, topK).map(s => s.chunk);
  }

  /**
   * Inserts a triple into the enterprise Knowledge Graph.
   */
  public addKnowledgeTriple(subject: string, predicate: string, object: string, confidence: number = 0.95): void {
    this.knowledgeGraph.push({ subject, predicate, object, confidence });
  }

  /**
   * Queries the Knowledge Graph for triples matching subject or object.
   */
  public queryKnowledgeGraph(term: string): KnowledgeGraphTriple[] {
    const lower = term.toLowerCase();
    return this.knowledgeGraph.filter(
      t => t.subject.toLowerCase().includes(lower) || t.object.toLowerCase().includes(lower)
    );
  }

  /**
   * Assembles a RAG prompt context by merging short-term memory, semantic search, and graph triples.
   */
  public assembleRagContext(agentId: string, taskPrompt: string): string {
    const stList = this.shortTermMemory.get(agentId) || [];
    const recentSt = stList.slice(-3).map(c => `- [ST] ${c.content}`).join('\n');
    const semanticMatches = this.searchSemanticMemory(taskPrompt, 3).map(c => `- [Semantic RAG] ${c.content}`).join('\n');
    const kgTriples = this.queryKnowledgeGraph(taskPrompt).map(t => `- [KG] (${t.subject}) -[${t.predicate}]-> (${t.object})`).join('\n');

    return [
      '=== ACTIVE CONVERSATION CONTEXT ===',
      recentSt || '(No recent short-term context)',
      '\n=== RETRIEVED LONG-TERM & SHARED COMPANY MEMORY ===',
      semanticMatches || '(No semantic matches)',
      '\n=== KNOWLEDGE GRAPH ENTITY RELATIONS ===',
      kgTriples || '(No graph triples found)'
    ].join('\n');
  }

  public getLongTermCount(): number {
    return this.longTermVectorStore.length;
  }

  public getSharedMemoryCount(): number {
    return this.sharedGlobalMemory.length;
  }

  public getKnowledgeGraph(): KnowledgeGraphTriple[] {
    return this.knowledgeGraph;
  }
}
