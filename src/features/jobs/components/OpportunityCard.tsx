import { Pressable, StyleSheet, View } from 'react-native';

import type { JobPosting } from '@/features/jobs/types/JobPosting';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { Card } from '@/shared/ui/Card';
import { formatSoles } from '@/shared/utils/formatSoles';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

const toneContainer = {
  primary: 'primaryContainer',
  accent: 'accentContainer',
  verified: 'verifiedContainer',
} as const;

const toneText = {
  primary: 'primary',
  accent: 'onAccentContainer',
  verified: 'verified',
} as const;

type OpportunityCardProps = {
  job: JobPosting;
  applied: boolean;
  onApply: () => void;
};

export function OpportunityCard({ job, applied, onApply }: OpportunityCardProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors, colors[toneContainer[job.categoryTone]]);

  return (
    <Card>
      <View style={styles.heading}>
        <View style={styles.copy}>
          <View style={styles.category}>
            <AppText variant="labelSm" tone={toneText[job.categoryTone]}>
              {job.category}
            </AppText>
          </View>
          <AppText variant="titleMd">{job.title}</AppText>
        </View>
        <AppText variant="titleMd" tone="primary">
          {formatSoles(job.budgetSoles)}
        </AppText>
      </View>
      <View style={styles.meta}>
        <Meta icon="location" label={job.districtLabel} />
        <Meta icon="schedule" label={job.scheduleLabel} />
        <Meta icon="group" label={job.workerCountLabel} />
      </View>
      <View style={styles.footer}>
        <AppText variant="labelSm" tone="onSurfaceVariant">
          {job.postedLabel} · {job.applicantCount} {job.applicantCount === 1 ? 'postulante' : 'postulantes'}
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={applied ? 'Ya postulaste' : `Postular a ${job.title}`}
          disabled={applied}
          onPress={onApply}
          style={({ pressed }) => [applied ? styles.applied : styles.apply, pressed && !applied && styles.applyPressed]}>
          <AppText variant="labelLg" tone={applied ? 'onSuccessContainer' : 'onAccent'}>
            {applied ? 'Postulaste' : 'Postular'}
          </AppText>
        </Pressable>
      </View>
    </Card>
  );
}

function Meta({ icon, label }: { icon: 'location' | 'schedule' | 'group'; label: string }) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors, colors.primaryContainer);
  return (
    <View style={styles.metaItem}>
      <AppIcon name={icon} color={colors.onSurfaceVariant} size={typography.labelLg.fontSize} />
      <AppText variant="bodyMd" tone="onSurfaceVariant">
        {label}
      </AppText>
    </View>
  );
}

function createStyles(colors: AppColors, categoryColor: string) {
  return StyleSheet.create({
    heading: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.gutterSm },
    copy: { flex: 1, gap: spacing.gutterSm },
    category: {
      alignSelf: 'flex-start',
      backgroundColor: categoryColor,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterSm,
      paddingVertical: spacing.gutterXs,
    },
    meta: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.gutterMd },
    metaItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterXs },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.surfaceContainerLow,
      paddingTop: spacing.gutterSm,
    },
    apply: {
      backgroundColor: colors.accent,
      borderRadius: radius.md,
      paddingHorizontal: spacing.gutterLg,
      paddingVertical: spacing.gutterSm,
    },
    applyPressed: { backgroundColor: colors.accentHover },
    applied: {
      backgroundColor: colors.successContainer,
      borderRadius: radius.md,
      paddingHorizontal: spacing.gutterLg,
      paddingVertical: spacing.gutterSm,
    },
  });
}
