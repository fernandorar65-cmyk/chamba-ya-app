import { useCallback, useEffect, useState } from 'react';

import type { WorkerProfile } from '@/features/workers/types/WorkerProfile';
import { listWorkers } from '@/features/workers/services/workerService';
import { filterWorkers } from '@/features/workers/utils/filterWorkers';
import { useLocalCatalog } from '@/shared/hooks/useLocalCatalog';

export function useWorkerSearch(initialQuery: string) {
  const loader = useCallback(async (): Promise<readonly WorkerProfile[] | null> => {
    await listWorkers();
    return null;
  }, []);
  const catalog = useLocalCatalog(loader);
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);
  const [highRating, setHighRating] = useState(false);
  const [availableToday, setAvailableToday] = useState(false);
  const [withReferencePrice, setWithReferencePrice] = useState(false);

  const results = catalog.data
    ? filterWorkers(catalog.data, {
        query,
        minRating: highRating ? 4.5 : null,
        availableToday,
        withReferencePrice,
      })
    : [];

  return {
    status: catalog.status,
    errorMessage: catalog.errorMessage,
    reload: catalog.reload,
    query,
    setQuery,
    highRating,
    toggleHighRating: () => setHighRating((current) => !current),
    availableToday,
    toggleAvailableToday: () => setAvailableToday((current) => !current),
    withReferencePrice,
    toggleReferencePrice: () => setWithReferencePrice((current) => !current),
    results,
  };
}
