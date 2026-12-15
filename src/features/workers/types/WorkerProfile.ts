export type WorkerReview = {
  id: string;
  authorLabel: string;
  rating: number;
  comment: string;
};

export type WorkerPortfolioItem = {
  url: string;
  label: string;
};

export type WorkerProfile = {
  id: string;
  fullName: string;
  tradeLabel: string;
  skillsLabel: string;
  trades: readonly string[];
  districts: readonly string[];
  districtsLabel: string;
  summaryDistrictLabel: string;
  rating: number;
  reviewCount: number;
  photoUrl: string;
  verified: boolean;
  availableToday: boolean;
  referencePriceSoles: number | null;
  priceCaption: string;
  specialties: readonly string[];
  availabilityLabel: string;
  experience: string;
  portfolio: readonly WorkerPortfolioItem[];
  reviews: readonly WorkerReview[];
};
