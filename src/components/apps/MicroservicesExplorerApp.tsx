import React, { useState } from 'react';
import { MICROSERVICE_REGISTRY } from '../../data/microservices';
import { MicroserviceSpecification, ServiceCategory } from '../../types/microservice';
import { Badge } from '../common/Badge';
import { OsIcon } from '../common/Icons';

const CATEGORIES: Array<ServiceCategory | 'ALL'> = [
  'ALL',
  'Identity & Auth',
  'Gateway & Routing',
  'Organization & Workspace',
  'Workflow & Orchestration',
  'Multi-Agent Engine',
  'Multi-LLM & Inference',
  'Memory & RAG',
  'Tool & Sandbox Execution',
  'Media & Generative AI',
  'Collaboration & Realtime',
  'Storage & Document',
  'Data & Analytics',
  'Security & Compliance',
  'Quality & Testing'
];

export const MicroservicesExplorerApp: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<ServiceCategory | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const [selectedService, setSelectedService] = useState<MicroserviceSpecification>(MICROSERVICE_REGISTRY[0]);
  const [activeSpecTab, setActiveSpecTab] = useState<'rest' | 'graphql' | 'events' | 'k8s' | 'docker'>('rest');

  const filteredServices = MICROSERVICE_REGISTRY.filter(srv => {
    const matchCat = selectedCat === 'ALL' || srv.category === selectedCat;
    const matchSearch =
      srv.name.toLowerCase().includes(search.toLowerCase()) ||
      srv.id.toLowerCase().includes(search.toLowerCase()) ||
      srv.purpose.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="h-full flex flex-col bg-os-bg text-gray-100 overflow-hidden">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between px-6 py-4 border-b border-os-border bg-os-slate/80 gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Distributed Microservices Architecture Catalog (107 Services)
          </h2>
          <p className="text-xs text-gray-400">
            Every service defines REST/GraphQL APIs, Kafka events, database schemas, scaling policies, and Kubernetes manifests
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <OsIcon name="search" className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search services (e.g. llm-router, vector-db, rbac)..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-gray-200 focus:outline-none focus:border-blue-500 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Layer Category Tabs */}
      <div className="flex items-center gap-2 px-6 py-2 border-b border-os-border overflow-x-auto bg-os-card/50">
        {CATEGORIES.map(cat => {
          const isSelected = selectedCat === cat;
          const count = cat === 'ALL' ? MICROSERVICE_REGISTRY.length : MICROSERVICE_REGISTRY.filter(s => s.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-gray-800/80 hover:bg-gray-800 text-gray-400 hover:text-gray-200'
              }`}
            >
              <span>{cat}</span>
              <span className="text-[10px] opacity-75 font-mono">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Main Split View: Left List of Services, Right Detailed Specification */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Services List */}
        <div className="w-80 border-r border-os-border bg-os-card overflow-y-auto p-3 space-y-2">
          {filteredServices.map(srv => {
            const isSelected = selectedService.id === srv.id;
            return (
              <button
                key={srv.id}
                onClick={() => setSelectedService(srv)}
                className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col gap-1.5 ${
                  isSelected
                    ? 'bg-blue-900/30 border-blue-600 text-white shadow-lg'
                    : 'bg-gray-900/40 border-gray-800 hover:border-gray-700 text-gray-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs truncate">{srv.name}</span>
                  <Badge variant="emerald" size="sm">:{srv.port}</Badge>
                </div>
                <div className="text-[11px] text-gray-400 font-mono truncate">{srv.id}</div>
                <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono pt-1 border-t border-gray-800/60">
                  <span>{srv.category}</span>
                  <span>{srv.latencyMs}ms avg</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Service Specification Panel */}
        <div className="flex-1 flex flex-col bg-os-bg overflow-y-auto">
          {/* Service Title & Primary Metadata */}
          <div className="p-6 border-b border-os-border bg-os-slate/40 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold text-white">{selectedService.name}</h3>
                  <Badge variant="blue">Version {selectedService.version}</Badge>
                  <Badge variant="emerald">{selectedService.status}</Badge>
                </div>
                <p className="text-xs text-gray-400 font-mono mt-1">
                  Service ID: <span className="text-blue-300">{selectedService.id}</span> • Port:{' '}
                  <span className="text-amber-400">{selectedService.port}</span> • Layer:{' '}
                  <span className="text-purple-300">{selectedService.category}</span>
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="px-3 py-1 bg-gray-900 rounded border border-gray-800 text-emerald-400">
                  Latency: {selectedService.latencyMs}ms
                </span>
                <span className="px-3 py-1 bg-gray-900 rounded border border-gray-800 text-blue-400">
                  {selectedService.throughputRps} rps
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-200 leading-relaxed bg-gray-900/60 p-3.5 rounded-xl border border-gray-800 font-mono">
              {selectedService.purpose}
            </p>

            {/* Architecture Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
              <div className="p-3 bg-gray-900/80 rounded-lg border border-gray-800">
                <span className="text-gray-500 uppercase block mb-1">Primary Database</span>
                <span className="text-gray-200 font-bold">{selectedService.database}</span>
              </div>
              <div className="p-3 bg-gray-900/80 rounded-lg border border-gray-800">
                <span className="text-gray-500 uppercase block mb-1">Caching Layer</span>
                <span className="text-gray-200 font-bold">{selectedService.caching}</span>
              </div>
              <div className="p-3 bg-gray-900/80 rounded-lg border border-gray-800">
                <span className="text-gray-500 uppercase block mb-1">Scaling Strategy</span>
                <span className="text-emerald-400 font-bold">
                  {selectedService.scaling.minReplicas} - {selectedService.scaling.maxReplicas} pods (HPA: {selectedService.scaling.hpaMetric})
                </span>
              </div>
              <div className="p-3 bg-gray-900/80 rounded-lg border border-gray-800">
                <span className="text-gray-500 uppercase block mb-1">Disaster Recovery</span>
                <span className="text-amber-400 font-bold">
                  RTO: {selectedService.failureRecovery.disasterRecoveryRTO} • RPO: {selectedService.failureRecovery.disasterRecoveryRPO}
                </span>
              </div>
            </div>
          </div>

          {/* Specification Tabs Header */}
          <div className="flex items-center gap-2 px-6 py-3 border-b border-os-border bg-os-card">
            {[
              { id: 'rest', label: 'REST APIs' },
              { id: 'graphql', label: 'GraphQL Federation' },
              { id: 'events', label: 'Event Topics (Kafka/Redis)' },
              { id: 'k8s', label: 'Kubernetes Manifest' },
              { id: 'docker', label: 'Dockerfile Spec' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveSpecTab(tab.id as any)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeSpecTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="p-6 flex-1 overflow-y-auto space-y-4 font-mono text-xs">
            {activeSpecTab === 'rest' && (
              <div className="space-y-3">
                <h4 className="font-semibold text-white">RESTful Endpoints ({selectedService.restApis.length})</h4>
                {selectedService.restApis.map((api, idx) => {
                  const methodColor: Record<string, string> = {
                    GET: 'bg-blue-900/50 text-blue-300 border-blue-700',
                    POST: 'bg-emerald-900/50 text-emerald-300 border-emerald-700',
                    PUT: 'bg-amber-900/50 text-amber-300 border-amber-700',
                    PATCH: 'bg-cyan-900/50 text-cyan-300 border-cyan-700',
                    DELETE: 'bg-rose-900/50 text-rose-300 border-rose-700'
                  };

                  const colorClass = methodColor[api.method] || 'bg-gray-800 text-gray-300 border-gray-700';

                  return (
                    <div key={idx} className="p-4 rounded-xl bg-gray-900 border border-gray-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-0.5 rounded font-bold border ${colorClass}`}>
                            {api.method}
                          </span>
                          <span className="text-white font-bold">{api.path}</span>
                        </div>
                        <span className="text-gray-400">Rate limit: {api.rateLimitPerMin} / min</span>
                      </div>
                      <p className="text-gray-400">{api.description}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {activeSpecTab === 'graphql' && (
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Apollo Supergraph Federation Schema</h4>
                {selectedService.graphQl.map((gql, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-gray-900 border border-gray-800 space-y-2">
                    <div className="flex items-center justify-between text-purple-400 font-bold">
                      <span>type {gql.queryOrMutation}</span>
                      <span className="text-xs text-gray-500">Federated Subgraph</span>
                    </div>
                    <pre className="text-gray-200 bg-gray-950 p-3 rounded border border-gray-800">
                      {gql.signature}
                    </pre>
                    <p className="text-gray-400">{gql.description}</p>
                  </div>
                ))}
              </div>
            )}

            {activeSpecTab === 'events' && (
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Event Bus Subscriptions & Publications</h4>
                {selectedService.events.map((evt, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-gray-900 border border-gray-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white font-bold">{evt.topic}</span>
                      <Badge variant={evt.direction === 'PUBLISH' ? 'emerald' : 'blue'} size="sm">
                        {evt.direction}
                      </Badge>
                    </div>
                    <p className="text-gray-400">{evt.schemaDescription}</p>
                  </div>
                ))}
              </div>
            )}

            {activeSpecTab === 'k8s' && (
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Kubernetes Deployment Manifest</h4>
                <pre className="text-gray-200 bg-gray-950 p-4 rounded-xl border border-gray-800 leading-relaxed">
{`apiVersion: apps/v1
kind: ${selectedService.kubernetes.kind}
metadata:
  name: ${selectedService.id}
  namespace: ${selectedService.kubernetes.namespace}
  labels:
    app: ${selectedService.id}
    layer: ${selectedService.category.toLowerCase().replace(/[^a-z0-9]/g, '-')}
spec:
  replicas: ${selectedService.scaling.minReplicas}
  selector:
    matchLabels:
      app: ${selectedService.id}
  template:
    metadata:
      labels:
        app: ${selectedService.id}
    spec:
      containers:
      - name: ${selectedService.id}
        image: agi-registry/${selectedService.id}:v${selectedService.version}
        ports:
        - containerPort: ${selectedService.port}
        resources:
          limits:
            cpu: "${selectedService.kubernetes.cpuLimit}"
            memory: "${selectedService.kubernetes.memoryLimit}"
          requests:
            cpu: "500m"
            memory: "512Mi"
        livenessProbe:
          httpGet:
            path: ${selectedService.docker.healthCheckPath}
            port: ${selectedService.port}
          initialDelaySeconds: 15
          periodSeconds: 10`}
                </pre>
              </div>
            )}

            {activeSpecTab === 'docker' && (
              <div className="space-y-3">
                <h4 className="font-semibold text-white">Production Dockerfile Specification</h4>
                <pre className="text-gray-200 bg-gray-950 p-4 rounded-xl border border-gray-800 leading-relaxed">
{`FROM ${selectedService.docker.baseImage} AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM ${selectedService.docker.baseImage} AS runner
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE ${selectedService.port}
ENV PORT=${selectedService.port}
${selectedService.docker.envVars.map(e => `ENV ${e}`).join('\n')}
HEALTHCHECK --interval=30s --timeout=3s \\
  CMD wget --no-verbose --tries=1 --spider http://localhost:${selectedService.port}${selectedService.docker.healthCheckPath} || exit 1
CMD ["node", "dist/server.js"]`}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
