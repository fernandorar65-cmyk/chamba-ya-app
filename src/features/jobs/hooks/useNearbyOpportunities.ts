import { useCallback, useState } from 'react';

import { applyToJob, listJobs } from '@/features/jobs/services/jobService';
import type { JobPosting } from '@/features/jobs/types/JobPosting';
import { filterOpportunities, type OpportunityFilter } from '@/features/jobs/utils/filterOpportunities';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';
import { apiErrorMessage } from '@/shared/services';

export function useNearbyOpportunities() {
  const loader = useCallback(async (): Promise<readonly JobPosting[] | null> => {
    await listJobs();
    return null;
  }, []);
  const catalog = useLocalCatalog(loader);
  const [filter, setFilter] = useState<OpportunityFilter>('all');
  const [appliedIds, setAppliedIds] = useState<readonly string[]>([]);
  const [actionError, setActionError] = useState<string | null>(null);
  const jobs = catalog.data ? filterOpportunities(catalog.data, filter) : [];

  const apply = async (jobId: string) => {
    if (appliedIds.includes(jobId)) return;
    setActionError(null);
    try {
      await applyToJob(jobId);
      setAppliedIds((current) => [...current, jobId]);
    } catch (caught) {
      setActionError(apiErrorMessage(caught));
    }
  };

  return {
    status: catalog.status,
    errorMessage: catalog.errorMessage,
    reload: catalog.reload,
    filter,
    setFilter,
    jobs,
    appliedIds,
    apply,
    actionError,
  };
}
