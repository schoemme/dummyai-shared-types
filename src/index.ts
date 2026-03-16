export interface Model {
  id: string;
  name: string;
  version: string;
  createdAt: string;
}

export interface InferenceRequest {
  modelId: string;
  input: Record<string, unknown>;
}

export interface InferenceResponse {
  requestId: string;
  modelId: string;
  output: Record<string, unknown>;
  latencyMs: number;
}

export interface ModelStatus {
  modelId: string;
  status: 'training' | 'ready' | 'failed' | 'deploying';
  progress: number;
  lastUpdated: string;
}
