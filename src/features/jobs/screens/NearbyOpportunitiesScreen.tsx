import { StyleSheet, View } from 'react-native';

import { OpportunityCard } from '@/features/jobs/components/OpportunityCard';
import { useNearbyOpportunities } from '@/features/jobs/hooks/useNearbyOpportunities';
import type { OpportunityFilter } from '@/features/jobs/utils/filterOpportunities';
import { AppText } from '@/shared/ui/AppText';
import { Chip, ChipRow } from '@/shared/ui/Chip';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';
import { radius, spacing, useChambaTheme, type AppColors } from '@/shared/theme';

const filters: readonly { id: OpportunityFilter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'plumbing', label: 'Gasfitería' },
  { id: 'today', label: 'Hoy' },
  { id: 'nearby', label: 'Surco / Miraflores' },
];

export function NearbyOpportunitiesScreen() {
  const feed = useNearbyOpportunities();
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);

  return (
    <Screen
      reserveBottomInset={false}
      header={
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <View style={styles.copy}>
              <AppText variant="headlineMd" tone="primary" accessibilityRole="header">
                Oportunidades cerca
              </AppText>
              <AppText variant="labelSm" tone="onSurfaceVariant">
                Trabajos publicados hoy en Lima y Callao
              </AppText>
            </View>
            <View style={styles.mode}>
              <AppText variant="labelSm" tone="primary">
                Modo trabajador
              </AppText>
            </View>
          </View>
          <ChipRow>
            {filters.map((filter) => (
              <Chip
                key={filter.id}
                label={filter.label}
                selected={feed.filter === filter.id}
                onPress={() => feed.setFilter(filter.id)}
              />
            ))}
          </ChipRow>
        </View>
      }>
      {feed.status === 'loading' ? <LoadingState label="Buscando oportunidades…" /> : null}
      {feed.status === 'error' && feed.errorMessage ? <ErrorState message={feed.errorMessage} onRetry={feed.reload} /> : null}
      {feed.status === 'ready' && feed.jobs.length === 0 ? (
        <EmptyState
          title="No hay oportunidades con ese filtro"
          message="Prueba con Todas o vuelve más tarde. En Lima y Callao se publican trabajos todo el día."
        />
      ) : null}
      {feed.actionError ? (
        <AppText variant="labelSm" tone="error">
          {feed.actionError}
        </AppText>
      ) : null}
      {feed.status === 'ready'
        ? feed.jobs.map((job) => (
            <OpportunityCard
              key={job.id}
              job={job}
              applied={feed.appliedIds.includes(job.id)}
              onApply={() => feed.apply(job.id)}
            />
          ))
        : null}
    </Screen>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    header: { gap: spacing.gutterMd },
    titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: spacing.gutterMd },
    copy: { flex: 1, gap: spacing.gutterXs },
    mode: {
      backgroundColor: colors.primaryContainer,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterMd,
      paddingVertical: spacing.gutterXs,
    },
  });
}
