import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, TextInput, View } from 'react-native';

import { WorkerResultCard } from '@/features/workers/components/WorkerResultCard';
import { useWorkerSearch } from '@/features/workers/hooks/useWorkerSearch';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { Chip, ChipRow } from '@/shared/ui/Chip';
import { IconButton } from '@/shared/ui/Buttons';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

export function SearchScreen() {
  const params = useLocalSearchParams<{ query?: string }>();
  const initialQuery = typeof params.query === 'string' && params.query.length > 0 ? params.query : 'Gasfitero';
  const search = useWorkerSearch(initialQuery);
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);

  return (
    <Screen
      reserveBottomInset={false}
      header={
        <View style={styles.header}>
          <View style={styles.searchRow}>
            <IconButton label="Volver" icon="back" onPress={() => router.back()} />
            <View style={styles.field}>
              <AppIcon name="search" color={colors.primary} size={typography.titleMd.fontSize} />
              <TextInput
                accessibilityLabel="Buscar trabajadores"
                value={search.query}
                onChangeText={search.setQuery}
                style={styles.input}
              />
            </View>
          </View>
          <ChipRow>
            <Chip label="Surco" icon="location" selected />
            <Chip label="4.5+" icon="star" iconColor={colors.warning} selected={search.highRating} onPress={search.toggleHighRating} />
            <Chip label="Disponible hoy" selected={search.availableToday} onPress={search.toggleAvailableToday} />
            <Chip label="Precio ref." selected={search.withReferencePrice} onPress={search.toggleReferencePrice} />
          </ChipRow>
        </View>
      }>
      {search.status === 'loading' ? <LoadingState label="Buscando trabajadores…" /> : null}
      {search.status === 'error' && search.errorMessage ? (
        <ErrorState message={search.errorMessage} onRetry={search.reload} />
      ) : null}
      {search.status === 'ready' ? (
        <View style={styles.results}>
          <View style={styles.summary}>
            <AppText variant="bodyMd" tone="onSurfaceVariant">
              {search.results.length} trabajadores verificados cerca
            </AppText>
            <AppText variant="labelSm" tone="primary">
              Orden: Mejor calificados
            </AppText>
          </View>
          {search.results.length === 0 ? (
            <EmptyState
              title="Nadie coincide con esa búsqueda"
              message="Prueba con otro oficio o quita un filtro. En Surco hay gasfiteros, electricistas y más."
            />
          ) : (
            search.results.map((worker) => (
              <WorkerResultCard key={worker.id} worker={worker} onOpen={() => router.push(`/workers/${worker.id}`)} />
            ))
          )}
        </View>
      ) : null}
    </Screen>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    header: { gap: spacing.gutterMd },
    searchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterSm },
    field: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.gutterSm,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      borderRadius: radius.md,
      paddingHorizontal: spacing.gutterMd,
      paddingVertical: spacing.gutterSm,
    },
    input: { ...typography.bodyMd, flex: 1, color: colors.onSurface },
    results: { gap: spacing.gutterLg },
    summary: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.gutterSm },
  });
}
