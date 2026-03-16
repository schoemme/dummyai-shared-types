import { Model, InferenceRequest, InferenceResponse, ModelStatus } from '../index';

describe('shared-types', () => {
  it('should create a valid ModelStatus object', () => {
    const status: ModelStatus = {
      modelId: 'model-001',
      status: 'training',
      progress: 65,
      lastUpdated: '2026-01-15T10:00:00.000Z',
    };

    expect(status.modelId).toBe('model-001');
    expect(status.status).toBe('training');
    expect(status.progress).toBe(65);
    expect(status.lastUpdated).toBe('2026-01-15T10:00:00.000Z');
  });

  it('should allow all valid status values', () => {
    const statuses: ModelStatus['status'][] = ['training', 'ready', 'failed', 'deploying'];
    statuses.forEach((s) => {
      const status: ModelStatus = {
        modelId: 'model-001',
        status: s,
        progress: 50,
        lastUpdated: new Date().toISOString(),
      };
      expect(status.status).toBe(s);
    });
  });

  it('should export Model interface', () => {
    const model: Model = {
      id: 'model-001',
      name: 'test',
      version: '1.0.0',
      createdAt: '2026-01-01',
    };
    expect(model.id).toBe('model-001');
  });

  it('should export InferenceRequest interface', () => {
    const req: InferenceRequest = {
      modelId: 'model-001',
      input: { text: 'hello' },
    };
    expect(req.modelId).toBe('model-001');
  });

  it('should export InferenceResponse interface', () => {
    const res: InferenceResponse = {
      requestId: 'req-001',
      modelId: 'model-001',
      output: { result: 'positive' },
      latencyMs: 100,
    };
    expect(res.requestId).toBe('req-001');
  });
});
