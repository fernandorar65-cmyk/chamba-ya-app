export type MemberProfile = {
  fullName: string;
  districtLabel: string;
  phoneLabel: string;
  photoUrl: string;
  verified: boolean;
  publishedJobId: string | null;
  workerId: string | null;
};

export type SelectableOption = {
  id: string;
  label: string;
  selected: boolean;
};

export type WorkProfile = {
  workerId: string;
  photoUrl: string;
  specialties: readonly SelectableOption[];
  districts: readonly SelectableOption[];
  experience: string;
  availabilityLabel: string;
  active: boolean;
  portfolio: readonly { url: string; label: string }[];
};
