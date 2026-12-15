import { useCallback, useState } from 'react';

import { getWorker } from '@/features/workers/services/workerService';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';

export function useWorkerProfile(workerId: string) {
  const loader = useCallback(() => getWorker(workerId), [workerId]);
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
