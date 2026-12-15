import { apiRequest } from '@/shared/services';

export function listJobs(): Promise<unknown> {
  return apiRequest('/jobs');
}

export function getJob(jobId: string): Promise<unknown> {
  return apiRequest(`/jobs/${encodeURIComponent(jobId)}`);
}

export function createJob(body: object): Promise<unknown> {
  return apiRequest('/jobs', { method: 'POST', body });
}

export function applyToJob(jobId: string): Promise<unknown> {
  return apiRequest(`/jobs/${encodeURIComponent(jobId)}/applications`, { method: 'POST' });
}

export function acceptApplication(jobId: string, applicationId: string): Promise<unknown> {
  return apiRequest(
    `/jobs/${encodeURIComponent(jobId)}/applications/${encodeURIComponent(applicationId)}/accept`,
    { method: 'POST' },
  );
}
