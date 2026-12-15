import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/shared/ui/AppText';
import { radius, spacing, useChambaTheme, type AppColors } from '@/shared/theme';

export function LoadingState({ label = 'Cargando…' }: { label?: string }) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <View style={styles.box} accessibilityRole="progressbar" accessibilityLabel={label}>
      <ActivityIndicator color={colors.accent} />
      <AppText variant="bodyMd" tone="onSurfaceVariant">
        {label}
      </AppText>
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <View style={styles.box}>
      <AppText variant="titleMd" tone="error" align="center">
        Algo salió mal
      </AppText>
      <AppText variant="bodyMd" tone="onSurfaceVariant" align="center">
        {message}
      </AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Reintentar"
        onPress={onRetry}
        style={({ pressed }) => [styles.retry, pressed && styles.retryPressed]}>
        <AppText variant="labelLg" tone="onAccent">
          Reintentar
        </AppText>
      </Pressable>
    </View>
  );
}

export function EmptyState({ title, message }: { title: string; message: string }) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <View style={styles.box}>
      <AppText variant="titleMd" tone="primary" align="center">
        {title}
      </AppText>
      <AppText variant="bodyMd" tone="onSurfaceVariant" align="center">
        {message}
      </AppText>
    </View>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    box: {
      alignItems: 'center',
      gap: spacing.gutterMd,
      padding: spacing.gutterXl,
      borderRadius: radius.lg,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
    },
    retry: {
      backgroundColor: colors.accent,
      borderRadius: radius.md,
      paddingHorizontal: spacing.gutterXl,
      paddingVertical: spacing.gutterMd,
    },
    retryPressed: { backgroundColor: colors.accentHover },
  });
}
