import type { WorkerProfile } from '@/features/workers/types/WorkerProfile';

export type WorkerSearchFilters = {
  query: string;
  minRating: number | null;
  availableToday: boolean;
  withReferencePrice: boolean;
};

export function filterWorkers(workers: readonly WorkerProfile[], filters: WorkerSearchFilters): WorkerProfile[] {
  return workers
    .filter((worker) => {
      if (!matchesQuery(worker, filters.query)) return false;
      if (filters.minRating !== null && worker.rating < filters.minRating) return false;
      if (filters.availableToday && !worker.availableToday) return false;
      if (filters.withReferencePrice && worker.referencePriceSoles === null) return false;
      return true;
    })
    .slice()
    .sort((left, right) => right.rating - left.rating);
}

function matchesQuery(worker: WorkerProfile, query: string): boolean {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return true;
  const haystack = normalize(
    [worker.fullName, worker.tradeLabel, worker.skillsLabel, ...worker.trades, ...worker.districts].join(' '),
  );
  if (haystack.includes(normalizedQuery)) return true;
  const stem = normalizedQuery.slice(0, 6);
  return stem.length >= 4 && haystack.includes(stem);
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}
