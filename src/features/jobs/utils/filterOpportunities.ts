import type { JobPosting } from '@/features/jobs/types/JobPosting';

export type OpportunityFilter = 'all' | 'plumbing' | 'today' | 'nearby';

export function filterOpportunities(jobs: readonly JobPosting[], filter: OpportunityFilter): JobPosting[] {
  if (filter === 'plumbing') return jobs.filter((job) => job.category === 'Gasfitería');
  if (filter === 'today') return jobs.filter((job) => job.scheduleLabel.startsWith('Hoy'));
  if (filter === 'nearby') {
    return jobs.filter((job) => job.districtLabel.includes('Surco') || job.districtLabel.includes('Miraflores'));
  }
  return [...jobs];
}
