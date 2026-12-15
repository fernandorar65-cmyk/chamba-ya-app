import { Pressable, StyleSheet } from 'react-native';

import { AppIcon, type AppIconName } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

type ButtonProps = {
  label: string;
  onPress: () => void;
  icon?: AppIconName;
  disabled?: boolean;
};

export function PrimaryButton({ label, onPress, icon, disabled = false }: ButtonProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles.primary,
        pressed && styles.primaryPressed,
        disabled && styles.disabled,
      ]}>
      {icon ? <AppIcon name={icon} color={colors.onAccent} size={typography.titleMd.fontSize} /> : null}
      <AppText variant="labelLg" tone="onAccent">
        {label}
      </AppText>
    </Pressable>
  );
}

export function SecondaryButton({ label, onPress, icon, disabled = false }: ButtonProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.base, styles.secondary, pressed && styles.secondaryPressed, disabled && styles.disabled]}>
      {icon ? <AppIcon name={icon} color={colors.primary} size={typography.titleMd.fontSize} /> : null}
      <AppText variant="labelLg" tone="primary">
        {label}
      </AppText>
    </Pressable>
  );
}

export function IconButton({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: AppIconName;
  onPress: () => void;
}) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.icon, pressed && styles.secondaryPressed]}>
      <AppIcon name={icon} color={colors.onSurface} size={typography.titleMd.fontSize} />
    </Pressable>
  );
}

function createStyles(colors: AppColors) {
  const hit = spacing.gutterXl + spacing.gutterLg;
  return StyleSheet.create({
    base: {
      alignSelf: 'stretch',
      minHeight: hit,
      borderRadius: radius.md,
      paddingHorizontal: spacing.gutterXl,
      paddingVertical: spacing.gutterMd,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.gutterSm,
    },
    primary: { backgroundColor: colors.accent },
    primaryPressed: { backgroundColor: colors.accentHover },
    secondary: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    secondaryPressed: { backgroundColor: colors.surfaceContainerLow },
    disabled: { opacity: 0.6 },
    icon: {
      width: hit,
      height: hit,
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
    },
  });
}
