import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ApplicationCard } from '@/features/jobs/components/ApplicationCard';
import { usePublication } from '@/features/jobs/hooks/usePublication';
import { AppText } from '@/shared/ui/AppText';
import { Card } from '@/shared/ui/Card';
import { IconButton } from '@/shared/ui/Buttons';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';
import { formatSoles } from '@/shared/utils/formatSoles';
import { radius, spacing, useChambaTheme, type AppColors } from '@/shared/theme';

export function PublicationScreen() {
  const params = useLocalSearchParams<{ jobId: string }>();
  const jobId = typeof params.jobId === 'string' ? params.jobId : '';
  const publication = usePublication(jobId);
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const job = publication.job;

  return (
    <Screen
      reserveBottomInset={false}
      header={
        <View style={styles.header}>
          <IconButton label="Volver" icon="back" onPress={() => router.back()} />
          <AppText variant="titleMd" tone="primary">
            Mi publicación
          </AppText>
          <Pressable accessibilityRole="button" accessibilityLabel="Comparar postulaciones" onPress={publication.toggleComparing}>
            <AppText variant="labelSm" tone="primary">
              {publication.comparing ? 'Orden original' : 'Comparar'}
            </AppText>
          </Pressable>
        </View>
      }>
      {publication.status === 'loading' ? <LoadingState label="Cargando publicación…" /> : null}
      {publication.status === 'error' && publication.errorMessage ? (
        <ErrorState message={publication.errorMessage} onRetry={publication.reload} />
      ) : null}
      {publication.status === 'ready' && !job ? (
        <EmptyState title="No encontramos esta publicación" message="Vuelve a inicio o publica un trabajo nuevo." />
      ) : null}
      {publication.status === 'ready' && job ? (
        <View style={styles.body}>
          <Card>
            <View style={styles.statusRow}>
              <View style={styles.status}>
                <AppText variant="labelSm" tone="onSuccessContainer">
                  {job.statusLabel}
                </AppText>
              </View>
              <AppText variant="titleMd" tone="primary">
                {formatSoles(job.budgetSoles)} ref.
              </AppText>
            </View>
            <AppText variant="headlineMd" tone="primary" accessibilityRole="header">
              {job.detailTitle}
            </AppText>
            <AppText variant="bodyMd" tone="onSurfaceVariant">
              {job.description}
            </AppText>
            <View style={styles.facts}>
              <Fact label="Distrito" value={`${job.districtLabel}, Lima`} />
              <Fact label="Fecha y hora" value={job.scheduleLabel.replace(' ', ' · ')} />
              <Fact label="Duración" value={job.durationLabel} />
              <Fact label="Vacantes" value={job.workerCountLabel} />
            </View>
          </Card>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <AppText variant="titleMd" tone="primary">
                Postulaciones recibidas ({publication.applications.length})
              </AppText>
              <AppText variant="labelSm" tone="primary">
                Ver panel
              </AppText>
            </View>
            {publication.actionError ? (
              <AppText variant="labelSm" tone="error">
                {publication.actionError}
              </AppText>
            ) : null}
            {publication.applications.length === 0 ? (
              <EmptyState
                title="Todavía no hay postulaciones"
                message="Cuando un especialista postule, vas a ver su propuesta y podrás contactarlo."
              />
            ) : (
              publication.applications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  accepted={publication.acceptedId === application.id}
                  onContact={() => router.push('/messages')}
                  onAccept={() => publication.accept(application.id)}
                />
              ))
            )}
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <View style={factStyles.fact}>
      <AppText variant="labelSm" tone="onSurfaceVariant">
        {label}
      </AppText>
      <AppText variant="labelLg">{value}</AppText>
    </View>
  );
}

const factStyles = StyleSheet.create({
  fact: { width: '48%', gap: spacing.gutterXs },
});

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    body: { gap: spacing.gutterXl },
    statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    status: {
      backgroundColor: colors.successContainer,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterSm,
      paddingVertical: spacing.gutterXs,
    },
    facts: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.gutterMd,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.surfaceContainerLow,
      paddingTop: spacing.gutterSm,
    },
    section: { gap: spacing.gutterMd },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  });
}
