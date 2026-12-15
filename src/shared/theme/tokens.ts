import type { TextStyle } from 'react-native';

/** Grafito y Azul Cobalto. Unico origen de color, tipo, espacio, radio y movimiento. */
export const lightColors = {
  primary: '#1E293B',
  onPrimary: '#FFFFFF',
  primaryContainer: '#F1F5F9',
  onPrimaryContainer: '#1E293B',
  accent: '#2563EB',
  accentHover: '#1D4ED8',
  onAccent: '#FFFFFF',
  accentContainer: '#DBEAFE',
  onAccentContainer: '#1E40AF',
  success: '#15803D',
  onSuccess: '#FFFFFF',
  successContainer: '#DCFCE7',
  onSuccessContainer: '#14532D',
  warning: '#B45309',
  onWarning: '#FFFFFF',
  warningContainer: '#FEF3C7',
  onWarningContainer: '#78350F',
  error: '#BA1A1A',
  onError: '#FFFFFF',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#93000A',
  verified: '#0369A1',
  onVerified: '#FFFFFF',
  verifiedContainer: '#E0F2FE',
  onVerifiedContainer: '#0C4A6E',
  surface: '#F8FAFC',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#F1F5F9',
  surfaceContainer: '#E2E8F0',
  surfaceContainerHigh: '#CBD5E1',
  onSurface: '#0A2540',
  onSurfaceVariant: '#475569',
  outline: '#64748B',
  outlineVariant: '#CBD5E1',
  scrim: '#0A2540',
} as const;

export type AppColors = { [K in keyof typeof lightColors]: string };

/**
 * Mismo rol que el claro, solo con hex del sistema.
 * Lienzo #0A2540, tarjetas #1E293B, texto #F8FAFC. El acento sigue en cobalto.
 */
export const darkColors: AppColors = {
  primary: '#F8FAFC',
  onPrimary: '#1E293B',
  primaryContainer: '#1E293B',
  onPrimaryContainer: '#F8FAFC',
  accent: '#2563EB',
  accentHover: '#1D4ED8',
  onAccent: '#FFFFFF',
  accentContainer: '#1E40AF',
  onAccentContainer: '#DBEAFE',
  success: '#15803D',
  onSuccess: '#FFFFFF',
  successContainer: '#14532D',
  onSuccessContainer: '#DCFCE7',
  warning: '#B45309',
  onWarning: '#FFFFFF',
  warningContainer: '#78350F',
  onWarningContainer: '#FEF3C7',
  error: '#BA1A1A',
  onError: '#FFFFFF',
  errorContainer: '#93000A',
  onErrorContainer: '#FFDAD6',
  verified: '#0369A1',
  onVerified: '#FFFFFF',
  verifiedContainer: '#0C4A6E',
  onVerifiedContainer: '#E0F2FE',
  surface: '#0A2540',
  surfaceContainerLowest: '#1E293B',
  surfaceContainerLow: '#1E293B',
  surfaceContainer: '#1E293B',
  surfaceContainerHigh: '#475569',
  onSurface: '#F8FAFC',
  onSurfaceVariant: '#CBD5E1',
  outline: '#64748B',
  outlineVariant: '#475569',
  scrim: '#0A2540',
};

export const fontFamily = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  mono: 'JetBrainsMono_600SemiBold',
} as const;

const weightFamily = {
  '400': fontFamily.regular,
  '500': fontFamily.medium,
  '600': fontFamily.semibold,
  '700': fontFamily.bold,
} as const;

export const typography = {
  displayLg: text('700', 36, 42, -0.5),
  displayLgMobile: text('700', 28, 34, -0.4),
  headlineLg: text('700', 24, 30, -0.3),
  headlineMd: text('700', 20, 26, -0.2),
  titleMd: text('600', 16, 22, -0.1),
  bodyLg: text('400', 16, 24, 0),
  bodyMd: text('400', 14, 20, 0),
  labelLg: text('600', 14, 20, 0),
  labelSm: text('600', 12, 16, 0.1),
  caption: text('500', 12, 16, 0.1),
  monoCode: {
    fontFamily: fontFamily.mono,
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
    letterSpacing: 2,
  },
} as const satisfies Record<string, TextStyle>;

export const spacing = {
  gutterXs: 4,
  gutterSm: 8,
  gutterMd: 12,
  gutterLg: 16,
  gutterXl: 24,
  section: 32,
  pageMargin: 16,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const motion = {
  stateChange: { duration: 120, easing: [0, 0, 0.2, 1] as const },
  surfaceEnter: { duration: 220, easing: [0.2, 0, 0, 1] as const },
  surfaceExit: { duration: 160, easing: [0.3, 0, 1, 1] as const },
} as const;

export const bottomTabs = [
  { key: 'home', label: 'Inicio' },
  { key: 'explore', label: 'Explorar' },
  { key: 'publish', label: 'Publicar' },
  { key: 'messages', label: 'Mensajes' },
  { key: 'profile', label: 'Mi perfil' },
] as const;

function text(
  fontWeight: keyof typeof weightFamily,
  fontSize: number,
  lineHeight: number,
  letterSpacing: number,
): TextStyle {
  return {
    fontFamily: weightFamily[fontWeight],
    fontWeight,
    fontSize,
    lineHeight,
    letterSpacing,
  };
}
