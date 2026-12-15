import type { JobPosting } from '@/features/jobs';
import type { WorkerProfile } from '@/features/workers';

const nearbyIds = ['carlos', 'luis'] as const;
const featuredIds = ['rosa', 'diego'] as const;

export type HomeFeed = {
  nearby: WorkerProfile[];
  featured: WorkerProfile[];
  recentJob: JobPosting | null;
};

export function buildHomeFeed(workers: readonly WorkerProfile[], jobs: readonly JobPosting[]): HomeFeed {
  const byId = new Map(workers.map((worker) => [worker.id, worker]));
  return {
    nearby: nearbyIds.flatMap((id) => {
      const worker = byId.get(id);
      return worker ? [worker] : [];
    }),
    featured: featuredIds.flatMap((id) => {
      const worker = byId.get(id);
      return worker ? [worker] : [];
    }),
    recentJob: jobs[0] ?? null,
  };
}
