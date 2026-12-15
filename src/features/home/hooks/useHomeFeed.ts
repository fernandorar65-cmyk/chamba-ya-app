import { useCallback } from 'react';

import { loadHomeMember, type HomeMember } from '@/features/home/services/memberService';
import { buildHomeFeed, type HomeFeed } from '@/features/home/utils/buildHomeFeed';
import { listJobs } from '@/features/jobs';
import { listWorkers } from '@/features/workers';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';

export type HomeSnapshot = HomeFeed & { member: HomeMember };

async function loadHomeSnapshot(): Promise<HomeSnapshot> {
  const [member, workers, jobs] = await Promise.all([loadHomeMember(), listWorkers(), listJobs()]);
  return { member, ...buildHomeFeed(workers, jobs) };
}

export function useHomeFeed() {
  const loader = useCallback(() => loadHomeSnapshot(), []);
  return useLocalCatalog(loader);
}
