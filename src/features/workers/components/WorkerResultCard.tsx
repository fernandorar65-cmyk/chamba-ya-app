import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import type { WorkerProfile } from '@/features/workers/types/WorkerProfile';
import { ratingLabel, referencePriceLabel } from '@/features/workers/utils/workerLabels';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { Card } from '@/shared/ui/Card';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

type WorkerResultCardProps = {
  worker: WorkerProfile;
  onOpen: () => void;
};

export function WorkerResultCard({ worker, onOpen }: WorkerResultCardProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const area = worker.districts.join(' · ');

  return (
    <Card>
      <View style={styles.row}>
        <Image source={{ uri: worker.photoUrl }} style={styles.photo} accessibilityLabel={worker.fullName} />
        <View style={styles.copy}>
          <View style={styles.titleRow}>
            <AppText variant="titleMd">{worker.fullName}</AppText>
            <View style={styles.rating}>
              <AppIcon name="star" color={colors.warning} size={typography.labelLg.fontSize} />
              <AppText variant="labelSm">{ratingLabel(worker.rating, worker.reviewCount)}</AppText>
            </View>
          </View>
          <AppText variant="bodyMd" tone="onSurfaceVariant">
            {worker.skillsLabel}
          </AppText>
          <View style={styles.meta}>
            {worker.verified ? (
              <View style={styles.verified}>
                <AppIcon name="verified" color={colors.onVerifiedContainer} size={typography.labelLg.fontSize} />
                <AppText variant="labelSm" tone="onVerifiedContainer">
                  Identidad verificada
                </AppText>
              </View>
            ) : null}
            <AppText variant="labelSm" tone="onSurfaceVariant">
              {area}
            </AppText>
          </View>
        </View>
      </View>
      <View style={styles.footer}>
        <View>
          <AppText variant="labelSm" tone="onSurfaceVariant">
            {worker.priceCaption}
          </AppText>
          <AppText variant="titleMd" tone="primary">
            {referencePriceLabel(worker.referencePriceSoles)}
          </AppText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Ver perfil de ${worker.fullName}`}
          onPress={onOpen}
          style={({ pressed }) => [styles.profile, pressed && styles.profilePressed]}>
          <AppText variant="labelLg" tone="onPrimary">
            Ver perfil
          </AppText>
        </Pressable>
      </View>
    </Card>
  );
}

function createStyles(colors: AppColors) {
  const photo = spacing.section * 2;
  return StyleSheet.create({
    row: { flexDirection: 'row', gap: spacing.gutterMd },
    photo: { width: photo, height: photo, borderRadius: radius.full },
    copy: { flex: 1, gap: spacing.gutterXs },
    titleRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.gutterSm },
    rating: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterXs },
    meta: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.gutterSm },
    verified: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.gutterXs,
      backgroundColor: colors.verifiedContainer,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterSm,
      paddingVertical: spacing.gutterXs,
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.surfaceContainerLow,
      paddingTop: spacing.gutterSm,
    },
    profile: {
      backgroundColor: colors.primary,
      borderRadius: radius.md,
      paddingHorizontal: spacing.gutterLg,
      paddingVertical: spacing.gutterSm,
    },
    profilePressed: { backgroundColor: colors.onPrimaryContainer },
  });
}
