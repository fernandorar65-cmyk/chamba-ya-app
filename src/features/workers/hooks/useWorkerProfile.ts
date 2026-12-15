import { useCallback, useState } from 'react';

import { getWorker } from '@/features/workers/services/workerService';
import type { WorkerProfile } from '@/features/workers/types/WorkerProfile';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';

export function useWorkerProfile(workerId: string) {
  const loader = useCallback(async (): Promise<WorkerProfile | null> => {
    await getWorker(workerId);
    return null;
  }, [workerId]);
  const catalog = useLocalCatalog(loader);
  const [saved, setSaved] = useState(false);
  const worker = catalog.data ?? null;

  return {
    status: catalog.status,
    errorMessage: catalog.errorMessage,
    reload: catalog.reload,
    worker,
    saved,
    toggleSaved: () => setSaved((current) => !current),
  };
}
