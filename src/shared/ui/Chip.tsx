import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { AppIcon, type AppIconName } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

type ChipProps = {
  label: string;
  selected?: boolean;
  icon?: AppIconName;
  iconColor?: string;
  onPress?: () => void;
};

export function Chip({ label, selected = false, icon, iconColor, onPress }: ChipProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors, selected);
  const content = (
    <>
      {icon ? (
        <AppIcon name={icon} color={iconColor ?? (selected ? colors.onPrimary : colors.onSurface)} size={typography.labelLg.fontSize} />
      ) : null}
      <AppText variant="labelSm" tone={selected ? 'onPrimary' : 'onSurface'}>
        {label}
      </AppText>
    </>
  );

  if (!onPress) return <Pressable style={styles.chip}>{content}</Pressable>;

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected }} onPress={onPress} style={styles.chip}>
      {content}
    </Pressable>
  );
}

export function ChipRow({ children }: { children: ReactNode }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={row.content}>
      {children}
    </ScrollView>
  );
}

const row = StyleSheet.create({
  content: { gap: spacing.gutterSm, paddingBottom: spacing.gutterXs },
});

function createStyles(colors: AppColors, selected: boolean) {
  return StyleSheet.create({
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.gutterXs,
      paddingHorizontal: spacing.gutterMd,
      paddingVertical: spacing.gutterXs,
      borderRadius: radius.full,
      backgroundColor: selected ? colors.primary : colors.surfaceContainerLowest,
      borderWidth: selected ? 0 : 1,
      borderColor: colors.outlineVariant,
    },
  });
}
