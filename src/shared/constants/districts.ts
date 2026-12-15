export const limaDistricts = [
  'Santiago de Surco',
  'Miraflores',
  'San Miguel',
  'Callao',
  'Los Olivos',
  'San Borja',
  'Jesús María',
] as const;

export type LimaDistrict = (typeof limaDistricts)[number];
