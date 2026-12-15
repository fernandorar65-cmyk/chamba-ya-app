import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import type { JobApplication } from '@/features/jobs/types/JobPosting';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { Card } from '@/shared/ui/Card';
import { PrimaryButton, SecondaryButton } from '@/shared/ui/Buttons';
import { formatSoles } from '@/shared/utils/formatSoles';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

type ApplicationCardProps = {
  application: JobApplication;
  accepted: boolean;
  onContact: () => void;
  onAccept: () => void;
};

export function ApplicationCard({ application, accepted, onContact, onAccept }: ApplicationCardProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);

  return (
    <Card>
      <View style={styles.row}>
        <Image source={{ uri: application.photoUrl }} style={styles.photo} accessibilityLabel={application.workerName} />
        <View style={styles.copy}>
          <View style={styles.name}>
            <AppText variant="titleMd">{application.workerName}</AppText>
            {application.verified ? (
              <AppIcon name="verified" color={colors.verified} size={typography.labelLg.fontSize} />
            ) : null}
          </View>
          <AppText variant="labelSm" tone="onSurfaceVariant">
            {application.ratingLabel} · Propuesta: {formatSoles(application.proposalSoles)}
          </AppText>
        </View>
      </View>
      <AppText variant="bodyMd" tone="onSurfaceVariant">
        “{application.message}”
      </AppText>
      <View style={styles.actions}>
        <View style={styles.action}>
          <SecondaryButton label="Contactar" onPress={onContact} />
        </View>
        <View style={styles.action}>
          <PrimaryButton label={accepted ? 'Aceptado' : 'Aceptar'} onPress={onAccept} disabled={accepted} />
        </View>
      </View>
    </Card>
  );
}

function createStyles(colors: AppColors) {
  const photo = spacing.section + spacing.gutterLg;
  return StyleSheet.create({
    row: { flexDirection: 'row', gap: spacing.gutterMd, alignItems: 'center' },
    photo: { width: photo, height: photo, borderRadius: radius.full },
    copy: { flex: 1, gap: spacing.gutterXs },
    name: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterXs },
    actions: { flexDirection: 'row', gap: spacing.gutterSm },
    action: { flex: 1 },
  });
}
