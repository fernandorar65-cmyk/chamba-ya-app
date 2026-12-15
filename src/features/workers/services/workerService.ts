import { z } from 'zod';

import type { WorkerProfile } from '@/features/workers/types/WorkerProfile';
import { ApiError, apiRequest } from '@/shared/services';

const workerSchema = z.object({
  id: z.string().min(1),
  fullName: z.string(),
  tradeLabel: z.string(),
  skillsLabel: z.string(),
  trades: z.array(z.string()),
  districts: z.array(z.string()),
  districtsLabel: z.string(),
  summaryDistrictLabel: z.string(),
  rating: z.number(),
  reviewCount: z.number().int(),
  photoUrl: z.string(),
  verified: z.boolean(),
  availableToday: z.boolean(),
  referencePriceSoles: z.number().nullable(),
  priceCaption: z.string(),
  specialties: z.array(z.string()),
  availabilityLabel: z.string(),
  experience: z.string(),
  portfolio: z.array(z.object({ url: z.string(), label: z.string() })),
  reviews: z.array(
    z.object({
      id: z.string(),
      authorLabel: z.string(),
      rating: z.number(),
      comment: z.string(),
    }),
  ),
});

const workerListSchema = z.object({
  items: z.array(workerSchema),
});

export async function listWorkers(query?: string): Promise<readonly WorkerProfile[]> {
  const response = await apiRequest('/workers', workerListSchema, {
    query: { query: query && query.trim().length > 0 ? query.trim() : undefined },
  });
  return response.items;
}

export async function getWorker(workerId: string): Promise<WorkerProfile | null> {
  try {
    return await apiRequest(`/workers/${encodeURIComponent(workerId)}`, workerSchema);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
