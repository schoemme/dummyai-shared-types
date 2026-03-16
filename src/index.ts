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

// TODO: ModelStatus type needed for the new status endpoint
