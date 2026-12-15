import { useCallback, useState } from 'react';

import { acceptApplication, getJob } from '@/features/jobs/services/jobService';
import type { JobPosting } from '@/features/jobs/types/JobPosting';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';
import { apiErrorMessage } from '@/shared/services';

export function usePublication(jobId: string) {
  const loader = useCallback(async (): Promise<JobPosting | null> => {
    await getJob(jobId);
    return null;
  }, [jobId]);
  const catalog = useLocalCatalog(loader);
  const [comparing, setComparing] = useState(false);
  const [acceptedId, setAcceptedId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const job = catalog.data ?? null;
  const applications = job
    ? [...job.applications].sort((left, right) => (comparing ? left.proposalSoles - right.proposalSoles : 0))
    : [];

  const accept = async (applicationId: string) => {
    setActionError(null);
    try {
      await acceptApplication(jobId, applicationId);
      setAcceptedId(applicationId);
    } catch (caught) {
      setActionError(apiErrorMessage(caught));
    }
  };

  return {
    status: catalog.status,
    errorMessage: catalog.errorMessage,
    reload: catalog.reload,
    job,
    applications,
    comparing,
    toggleComparing: () => setComparing((current) => !current),
    acceptedId,
    accept,
    actionError,
  };
}
