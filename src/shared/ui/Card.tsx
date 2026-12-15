import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { spacing, radius, useChambaTheme, type AppColors } from '@/shared/theme';

type CardProps = {
  children: ReactNode;
  onPress?: () => void;
  label?: string;
};

export function Card({ children, onPress, label }: CardProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  if (!onPress) return <View style={styles.card}>{children}</View>;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.card}>
      {children}
    </Pressable>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    card: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterLg,
      gap: spacing.gutterMd,
    },
  });
}
