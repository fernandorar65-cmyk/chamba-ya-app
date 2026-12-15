import { apiRequest } from '@/shared/services';

export function listWorkers(): Promise<unknown> {
  return apiRequest('/workers');
}

export function getWorker(workerId: string): Promise<unknown> {
  return apiRequest(`/workers/${encodeURIComponent(workerId)}`);
}
