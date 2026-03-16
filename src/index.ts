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

export type ModelStatusState = 'training' | 'ready' | 'failed' | 'deploying';

export interface ModelStatus {
  modelId: string;
  status: ModelStatusState;
  progress: number; // 0-100
  lastUpdated: string;
}
