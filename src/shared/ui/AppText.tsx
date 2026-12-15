import type { ReactNode } from 'react';
import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';

import { typography, useChambaTheme, type AppColors } from '@/shared/theme';

type Variant = keyof typeof typography;
type Tone = keyof AppColors;

type AppTextProps = TextProps & {
  variant?: Variant;
  tone?: Tone;
  align?: TextStyle['textAlign'];
  children: ReactNode;
};

export function AppText({
  variant = 'bodyMd',
  tone = 'onSurface',
  align = 'left',
  style,
  children,
  ...rest
}: AppTextProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors[tone], align);
  return (
    <Text {...rest} style={[typography[variant], styles.text, style]}>
      {children}
    </Text>
  );
}

function createStyles(color: string, textAlign: TextStyle['textAlign']) {
  return StyleSheet.create({
    text: { color, textAlign },
  });
}
