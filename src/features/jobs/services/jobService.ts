import { z } from 'zod';

import type { CreateJobValues } from '@/features/jobs/utils/createJobSchema';
import type { JobPosting } from '@/features/jobs/types/JobPosting';
import { ApiError, apiRequest } from '@/shared/services';

const applicationSchema = z.object({
  id: z.string().min(1),
  workerId: z.string(),
  workerName: z.string(),
  photoUrl: z.string(),
  verified: z.boolean(),
  ratingLabel: z.string(),
  proposalSoles: z.number(),
  message: z.string(),
});

const jobSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  detailTitle: z.string(),
  description: z.string(),
  category: z.string(),
  categoryTone: z.enum(['primary', 'accent', 'verified']),
  districtLabel: z.string(),
  scheduleLabel: z.string(),
  durationLabel: z.string(),
  workerCountLabel: z.string(),
  budgetSoles: z.number(),
  applicantCount: z.number().int(),
  postedLabel: z.string(),
  statusLabel: z.string(),
  applications: z.array(applicationSchema),
});

const jobListSchema = z.object({
  items: z.array(jobSchema),
});

const createdJobSchema = z.object({
  id: z.string().min(1),
});

export async function listJobs(): Promise<readonly JobPosting[]> {
  const response = await apiRequest('/jobs', jobListSchema);
  return response.items;
}

export async function getJob(jobId: string): Promise<JobPosting | null> {
  try {
    return await apiRequest(`/jobs/${encodeURIComponent(jobId)}`, jobSchema);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function createJob(values: CreateJobValues): Promise<{ id: string }> {
  return apiRequest('/jobs', createdJobSchema, {
    method: 'POST',
    body: {
      title: values.title,
      description: values.description,
      category: values.category,
      specialty: values.specialty,
      workerCount: values.workerCount,
      district: values.district,
      schedule: values.schedule,
      duration: values.duration,
      budgetSoles: Number(values.budgetSoles),
    },
  });
}

export async function applyToJob(jobId: string): Promise<void> {
  await apiRequest(`/jobs/${encodeURIComponent(jobId)}/applications`, createdJobSchema, {
    method: 'POST',
  });
}

export async function acceptApplication(jobId: string, applicationId: string): Promise<void> {
  await apiRequest(
    `/jobs/${encodeURIComponent(jobId)}/applications/${encodeURIComponent(applicationId)}/accept`,
    z.object({ applicationId: z.string().min(1) }),
    { method: 'POST' },
  );
}
