import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';

import { FeaturedWorkerCard, NearbyWorkerRow } from '@/features/home/components/WorkerHighlights';
import { useHomeFeed } from '@/features/home/hooks/useHomeFeed';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { Card } from '@/shared/ui/Card';
import { PrimaryButton, SecondaryButton } from '@/shared/ui/Buttons';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';
import { tradeCategories } from '@/shared/constants/trades';
import { formatSoles } from '@/shared/utils/formatSoles';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

export function HomeScreen() {
  const feed = useHomeFeed();
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const data = feed.data;

  return (
    <Screen reserveBottomInset={false}>
      {feed.status === 'loading' ? <LoadingState label="Cargando tu inicio…" /> : null}
      {feed.status === 'error' && feed.errorMessage ? <ErrorState message={feed.errorMessage} onRetry={feed.reload} /> : null}
      {feed.status === 'ready' && !data ? (
        <EmptyState title="Tu inicio está vacío" message="Cuando el servicio responda, aquí aparecen tus trabajadores y trabajos." />
      ) : null}
      {feed.status === 'ready' && data ? (
        <View style={styles.body}>
          <View style={styles.header}>
            <View>
              <AppText variant="headlineMd" tone="primary" accessibilityRole="header">
                Hola, {data.member.firstName}
              </AppText>
              <View style={styles.location}>
                <AppIcon name="location" color={colors.accentHover} size={typography.titleMd.fontSize} />
                <AppText variant="labelSm">{data.member.districtLabel}</AppText>
                <AppIcon name="expand" color={colors.onSurface} size={typography.labelLg.fontSize} />
              </View>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel="Ir a mi perfil" onPress={() => router.push('/profile')}>
              <Image source={{ uri: data.member.photoUrl }} style={styles.avatar} accessibilityLabel={data.member.firstName} />
            </Pressable>
          </View>

          <View style={styles.section}>
            <Pressable
              accessibilityRole="search"
              accessibilityLabel="¿Qué necesitas hacer?"
              onPress={() => router.push({ pathname: '/search', params: { query: 'Gasfitero' } })}
              style={styles.search}>
              <AppIcon name="search" color={colors.primary} size={typography.headlineMd.fontSize} />
              <AppText variant="bodyLg" tone="onSurfaceVariant" style={styles.searchLabel}>
                ¿Qué necesitas hacer?
              </AppText>
              <AppIcon name="tune" color={colors.onSurfaceVariant} size={typography.titleMd.fontSize} />
            </Pressable>
            <PrimaryButton label="Encontrar trabajadores" onPress={() => router.push({ pathname: '/search', params: { query: 'Gasfitero' } })} />
            <SecondaryButton label="Publicar un trabajo" onPress={() => router.push('/publish')} />
          </View>

          <View style={styles.section}>
            <SectionTitle title="Categorías populares" action="Ver todas" onAction={() => router.push({ pathname: '/search', params: { query: '' } })} />
            <View style={styles.categories}>
              {tradeCategories.map((category) => (
                <Pressable
                  key={category.id}
                  accessibilityRole="button"
                  accessibilityLabel={category.label}
                  onPress={() => router.push({ pathname: '/search', params: { query: category.label } })}
                  style={styles.category}>
                  <View style={[styles.categoryIcon, toneWell(styles, category.tone.container)]}>
                    <AppIcon name={category.icon} color={colors[category.tone.glyph]} size={typography.titleMd.fontSize} />
                  </View>
                  <AppText variant="labelSm" align="center">
                    {category.label}
                  </AppText>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <SectionTitle title="Trabajadores cercanos" action="Explorar" onAction={() => router.push({ pathname: '/search', params: { query: 'Gasfitero' } })} />
            {data.nearby.length === 0 ? (
              <EmptyState title="No hay trabajadores cerca" message="Prueba otra categoría o vuelve a cargar el inicio." />
            ) : (
              data.nearby.map((worker) => (
                <NearbyWorkerRow key={worker.id} worker={worker} onPress={() => router.push(`/workers/${worker.id}`)} />
              ))
            )}
          </View>

          <View style={styles.section}>
            <SectionTitle
              title="Oportunidades recientes"
              action="Ver más"
              onAction={() => router.push('/explore')}
            />
            {data.recentJob ? (
              <Card onPress={() => router.push(`/jobs/${data.recentJob?.id}`)} label={data.recentJob.title}>
                <View style={styles.jobTitle}>
                  <AppText variant="titleMd" style={styles.flex}>
                    {data.recentJob.title}
                  </AppText>
                  <AppText variant="labelLg" tone="primary">
                    {formatSoles(data.recentJob.budgetSoles)}
                  </AppText>
                </View>
                <AppText variant="bodyMd" tone="onSurfaceVariant">
                  {data.recentJob.districtLabel} · {data.recentJob.scheduleLabel} · {data.recentJob.workerCountLabel}
                </AppText>
                <View style={styles.jobFooter}>
                  <AppText variant="labelSm" tone="verified">
                    {data.recentJob.applicantCount} postulaciones
                  </AppText>
                  <AppText variant="labelSm" tone="primary">
                    Ver detalle →
                  </AppText>
                </View>
              </Card>
            ) : (
              <EmptyState title="Sin oportunidades recientes" message="Cuando publiques un trabajo, el resumen aparece aquí." />
            )}
          </View>

          <View style={styles.section}>
            <AppText variant="titleMd" tone="primary">
              Trabajadores destacados
            </AppText>
            <View style={styles.featured}>
              {data.featured.map((worker) => (
                <FeaturedWorkerCard key={worker.id} worker={worker} onPress={() => router.push(`/workers/${worker.id}`)} />
              ))}
            </View>
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

function SectionTitle({ title, action, onAction }: { title: string; action: string; onAction: () => void }) {
  return (
    <View style={sectionStyles.row}>
      <AppText variant="titleMd" tone="primary">
        {title}
      </AppText>
      <Pressable accessibilityRole="button" accessibilityLabel={action} onPress={onAction}>
        <AppText variant="labelSm" tone="primary">
          {action}
        </AppText>
      </Pressable>
    </View>
  );
}

const sectionStyles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});

function toneWell(
  styles: {
    wellPrimary: ViewStyle;
    wellAccent: ViewStyle;
    wellVerified: ViewStyle;
    wellSuccess: ViewStyle;
  },
  container: keyof AppColors,
): ViewStyle {
  if (container === 'accentContainer') return styles.wellAccent;
  if (container === 'verifiedContainer') return styles.wellVerified;
  if (container === 'successContainer') return styles.wellSuccess;
  return styles.wellPrimary;
}

function createStyles(colors: AppColors) {
  const avatar = spacing.section + spacing.gutterMd;
  const icon = spacing.section + spacing.gutterSm;
  return StyleSheet.create({
    body: { gap: spacing.gutterXl },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    location: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterXs, marginTop: spacing.gutterXs },
    avatar: {
      width: avatar,
      height: avatar,
      borderRadius: radius.full,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
    },
    section: { gap: spacing.gutterMd },
    search: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.gutterMd,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      paddingHorizontal: spacing.gutterLg,
      paddingVertical: spacing.gutterMd,
    },
    searchLabel: { flex: 1 },
    categories: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.gutterSm },
    category: {
      width: '31%',
      alignItems: 'center',
      gap: spacing.gutterXs,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterMd,
    },
    categoryIcon: {
      width: icon,
      height: icon,
      borderRadius: radius.full,
      alignItems: 'center',
      justifyContent: 'center',
    },
    wellPrimary: { backgroundColor: colors.primaryContainer },
    wellAccent: { backgroundColor: colors.accentContainer },
    wellVerified: { backgroundColor: colors.verifiedContainer },
    wellSuccess: { backgroundColor: colors.successContainer },
    jobTitle: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.gutterSm },
    jobFooter: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: spacing.gutterXs },
    featured: { flexDirection: 'row', gap: spacing.gutterMd },
    flex: { flex: 1 },
  });
}
