import type { AppIconName } from '@/shared/ui/AppIcon';
import type { AppColors } from '@/shared/theme';

export type TradeTone = {
  container: keyof AppColors;
  glyph: keyof AppColors;
};

export type TradeCategory = {
  id: string;
  label: string;
  icon: AppIconName;
  tone: TradeTone;
};

export const tradeCategories: readonly TradeCategory[] = [
  { id: 'plumbing', label: 'Gasfitería', icon: 'plumbing', tone: { container: 'primaryContainer', glyph: 'primary' } },
  { id: 'electrical', label: 'Electricidad', icon: 'bolt', tone: { container: 'accentContainer', glyph: 'onAccentContainer' } },
  { id: 'cleaning', label: 'Limpieza', icon: 'cleaning', tone: { container: 'verifiedContainer', glyph: 'verified' } },
  { id: 'moving', label: 'Mudanzas', icon: 'shipping', tone: { container: 'primaryContainer', glyph: 'primary' } },
  { id: 'paint', label: 'Pintura', icon: 'paint', tone: { container: 'accentContainer', glyph: 'onAccentContainer' } },
  { id: 'helpers', label: 'Ayudantes', icon: 'engineering', tone: { container: 'successContainer', glyph: 'success' } },
];
