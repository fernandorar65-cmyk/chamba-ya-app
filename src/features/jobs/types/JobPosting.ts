export type JobApplication = {
  id: string;
  workerId: string;
  workerName: string;
  photoUrl: string;
  verified: boolean;
  ratingLabel: string;
  proposalSoles: number;
  message: string;
};

export type JobCategoryTone = 'primary' | 'accent' | 'verified';

export type JobPosting = {
  id: string;
  title: string;
  detailTitle: string;
  description: string;
  category: string;
  categoryTone: JobCategoryTone;
  districtLabel: string;
  scheduleLabel: string;
  durationLabel: string;
  workerCountLabel: string;
  budgetSoles: number;
  applicantCount: number;
  postedLabel: string;
  statusLabel: string;
  applications: readonly JobApplication[];
};
