import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { ratingLabel } from '@/features/workers/utils/workerLabels';
import type { WorkerProfile } from '@/features/workers';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { Card } from '@/shared/ui/Card';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

export function NearbyWorkerRow({ worker, onPress }: { worker: WorkerProfile; onPress: () => void }) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const district = worker.summaryDistrictLabel;

  return (
    <Card onPress={onPress} label={worker.fullName}>
      <View style={styles.row}>
        <Image source={{ uri: worker.photoUrl }} style={styles.photo} accessibilityLabel={worker.fullName} />
        <View style={styles.copy}>
          <View style={styles.name}>
            <AppText variant="titleMd">{worker.fullName}</AppText>
            {worker.verified ? <AppIcon name="verified" color={colors.verified} size={typography.labelLg.fontSize} /> : null}
          </View>
          <AppText variant="bodyMd" tone="onSurfaceVariant">
            {worker.tradeLabel} · {district}
          </AppText>
          <View style={styles.meta}>
            <View style={styles.rating}>
              <AppIcon name="star" color={colors.warning} size={typography.labelLg.fontSize} />
              <AppText variant="labelSm">{ratingLabel(worker.rating, worker.reviewCount)}</AppText>
            </View>
            {worker.availableToday ? (
              <View style={styles.available}>
                <AppText variant="labelSm" tone="success">
                  Disponible hoy
                </AppText>
              </View>
            ) : worker.referencePriceSoles !== null ? (
              <AppText variant="labelSm" tone="primary">
                Desde S/ {worker.referencePriceSoles}
              </AppText>
            ) : null}
          </View>
        </View>
        <AppIcon name="chevronRight" color={colors.onSurfaceVariant} size={typography.titleMd.fontSize} />
      </View>
    </Card>
  );
}

export function FeaturedWorkerCard({ worker, onPress }: { worker: WorkerProfile; onPress: () => void }) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={worker.fullName} onPress={onPress} style={styles.featured}>
      <Image source={{ uri: worker.photoUrl }} style={styles.featuredPhoto} accessibilityLabel={worker.fullName} />
      <AppText variant="labelLg" align="center">
        {worker.fullName}
      </AppText>
      <AppText variant="labelSm" tone="onSurfaceVariant" align="center">
        {worker.tradeLabel} · {worker.summaryDistrictLabel}
      </AppText>
      <View style={styles.rating}>
        <AppIcon name="star" color={colors.warning} size={typography.labelLg.fontSize} />
        <AppText variant="labelSm">{ratingLabel(worker.rating, worker.reviewCount)}</AppText>
      </View>
    </Pressable>
  );
}

function createStyles(colors: AppColors) {
  const photo = spacing.section + spacing.gutterXl;
  const featured = spacing.section * 2;
  return StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterMd },
    photo: { width: photo, height: photo, borderRadius: radius.full },
    copy: { flex: 1, gap: spacing.gutterXs },
    name: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterXs },
    meta: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterSm, marginTop: spacing.gutterXs },
    rating: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterXs },
    available: {
      backgroundColor: colors.successContainer,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterSm,
      paddingVertical: spacing.gutterXs,
    },
    featured: {
      flex: 1,
      alignItems: 'center',
      gap: spacing.gutterXs,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterMd,
    },
    featuredPhoto: { width: featured, height: featured, borderRadius: radius.full },
  });
}
