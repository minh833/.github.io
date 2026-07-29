export type ServiceCategory =
  | 'Identity & Auth'
  | 'Gateway & Routing'
  | 'Organization & Workspace'
  | 'Workflow & Orchestration'
  | 'Multi-Agent Engine'
  | 'Multi-LLM & Inference'
  | 'Memory & RAG'
  | 'Tool & Sandbox Execution'
  | 'Media & Generative AI'
  | 'Collaboration & Realtime'
  | 'Storage & Document'
  | 'Data & Analytics'
  | 'Security & Compliance'
  | 'Quality & Testing';

export interface RestEndpointSpec {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  description: string;
  authRequired: boolean;
  rateLimitPerMin: number;
}

export interface GraphQLEndpointSpec {
  queryOrMutation: string;
  signature: string;
  description: string;
}

export interface EventDefinitionSpec {
  topic: string;
  direction: 'PUBLISH' | 'SUBSCRIBE' | 'BIDIRECTIONAL';
  schemaDescription: string;
}

export interface ScalingStrategySpec {
  minReplicas: number;
  maxReplicas: number;
  targetCpuUtilization: number;
  targetMemoryUtilization: number;
  hpaMetric: string;
}

export interface FailureRecoverySpec {
  circuitBreakerThreshold: string;
  retryPolicy: string;
  fallbackBehavior: string;
  disasterRecoveryRTO: string; // Recovery Time Objective
  disasterRecoveryRPO: string; // Recovery Point Objective
}

export interface DockerDeploymentSpec {
  baseImage: string;
  port: number;
  healthCheckPath: string;
  envVars: string[];
}

export interface KubernetesDeploymentSpec {
  kind: 'Deployment' | 'StatefulSet' | 'DaemonSet';
  namespace: string;
  serviceType: 'ClusterIP' | 'NodePort' | 'LoadBalancer';
  cpuLimit: string;
  memoryLimit: string;
  storageClass?: string;
}

export interface MicroserviceSpecification {
  id: string;
  name: string;
  category: ServiceCategory;
  port: number;
  version: string;
  purpose: string;
  responsibilities: string[];
  restApis: RestEndpointSpec[];
  graphQl: GraphQLEndpointSpec[];
  events: EventDefinitionSpec[];
  database: string;
  caching: string;
  scaling: ScalingStrategySpec;
  failureRecovery: FailureRecoverySpec;
  docker: DockerDeploymentSpec;
  kubernetes: KubernetesDeploymentSpec;
  status: 'ONLINE' | 'DEGRADED' | 'MAINTENANCE';
  latencyMs: number;
  throughputRps: number;
}
