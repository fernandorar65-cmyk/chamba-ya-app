import { useCallback } from 'react';

import { loadHomeMember } from '@/features/home/services/memberService';
import type { HomeMember } from '@/features/home/types/HomeMember';
import { type HomeFeed } from '@/features/home/utils/buildHomeFeed';
import { listJobs } from '@/features/jobs';
import { listWorkers } from '@/features/workers';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';

export type HomeSnapshot = HomeFeed & { member: HomeMember };

async function loadHomeSnapshot(): Promise<HomeSnapshot | null> {
  await Promise.all([loadHomeMember(), listWorkers(), listJobs()]);
  return null;
}

export function useHomeFeed() {
  const loader = useCallback(() => loadHomeSnapshot(), []);
  return useLocalCatalog(loader);
}
