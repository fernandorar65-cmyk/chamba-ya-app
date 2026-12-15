import { formatSoles } from '@/shared/utils/formatSoles';

export function referencePriceLabel(soles: number | null): string {
  if (soles === null) return 'A convenir';
  return `Desde ${formatSoles(soles)}`;
}

export function ratingLabel(rating: number, reviewCount?: number): string {
  if (reviewCount === undefined) return rating.toFixed(1);
  return `${rating.toFixed(1)} (${reviewCount})`;
}
