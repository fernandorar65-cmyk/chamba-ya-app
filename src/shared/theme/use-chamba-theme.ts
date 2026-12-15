import { useColorScheme } from '@/hooks/use-color-scheme';

import {
  bottomTabs,
  darkColors,
  lightColors,
  motion,
  radius,
  spacing,
  typography,
} from './tokens';

export function useChambaTheme() {
  const scheme = useColorScheme();
  const colorScheme = scheme === 'dark' ? 'dark' : 'light';

  return {
    colorScheme,
    colors: colorScheme === 'dark' ? darkColors : lightColors,
    typography,
    spacing,
    radius,
    motion,
    bottomTabs,
  } as const;
}

export type ChambaTheme = ReturnType<typeof useChambaTheme>;
