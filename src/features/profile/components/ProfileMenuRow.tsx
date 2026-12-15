import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, type AppIconName } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

type ProfileMenuRowProps = {
  icon: AppIconName;
  iconColor: string;
  label: string;
  onPress: () => void;
};

export function ProfileMenuRow({ icon, iconColor, label, onPress }: ProfileMenuRowProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.row}>
      <View style={styles.label}>
        <AppIcon name={icon} color={iconColor} size={typography.titleMd.fontSize} />
        <AppText variant="labelLg">{label}</AppText>
      </View>
      <AppIcon name="chevronRight" color={colors.onSurfaceVariant} size={typography.titleMd.fontSize} />
    </Pressable>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterLg,
    },
    label: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterMd, flex: 1 },
  });
}
