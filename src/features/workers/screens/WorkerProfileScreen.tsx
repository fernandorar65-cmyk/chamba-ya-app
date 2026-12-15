import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { useWorkerProfile } from '@/features/workers/hooks/useWorkerProfile';
import { ratingLabel } from '@/features/workers/utils/workerLabels';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { Card } from '@/shared/ui/Card';
import { IconButton } from '@/shared/ui/Buttons';
import { PrimaryButton, SecondaryButton } from '@/shared/ui/Buttons';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

export function WorkerProfileScreen() {
  const params = useLocalSearchParams<{ workerId: string }>();
  const workerId = typeof params.workerId === 'string' ? params.workerId : '';
  const profile = useWorkerProfile(workerId);
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const worker = profile.worker;

  return (
    <Screen
      header={
        <View style={styles.header}>
          <IconButton label="Volver" icon="back" onPress={() => router.back()} />
          <AppText variant="titleMd" tone="primary">
            Perfil del especialista
          </AppText>
          <IconButton
            label={profile.saved ? 'Quitar de favoritos' : 'Guardar en favoritos'}
            icon="favorite"
            onPress={profile.toggleSaved}
          />
        </View>
      }
      footer={
        worker ? (
          <View style={styles.actions}>
            <View style={styles.action}>
              <SecondaryButton label="Solicitar cotización" onPress={() => router.push('/messages')} />
            </View>
            <View style={styles.action}>
              <PrimaryButton label="Contactar" icon="chat" onPress={() => router.push('/messages')} />
            </View>
          </View>
        ) : null
      }>
      {profile.status === 'loading' ? <LoadingState label="Cargando perfil…" /> : null}
      {profile.status === 'error' && profile.errorMessage ? (
        <ErrorState message={profile.errorMessage} onRetry={profile.reload} />
      ) : null}
      {profile.status === 'ready' && !worker ? (
        <EmptyState title="No encontramos este perfil" message="Vuelve a la búsqueda y elige otro especialista." />
      ) : null}
      {profile.status === 'ready' && worker ? (
        <View style={styles.body}>
          <Card>
            <View style={styles.identity}>
              <Image source={{ uri: worker.photoUrl }} style={styles.photo} accessibilityLabel={worker.fullName} />
              <View style={styles.identityCopy}>
                <AppText variant="headlineMd" tone="primary" accessibilityRole="header">
                  {worker.fullName}
                </AppText>
                {worker.verified ? (
                  <View style={styles.verified}>
                    <AppIcon name="verified" color={colors.onVerifiedContainer} size={typography.labelLg.fontSize} />
                    <AppText variant="labelSm" tone="onVerifiedContainer">
                      Identidad verificada
                    </AppText>
                  </View>
                ) : null}
                <View style={styles.rating}>
                  <AppIcon name="star" color={colors.warning} size={typography.titleMd.fontSize} />
                  <AppText variant="labelLg">{ratingLabel(worker.rating)}</AppText>
                  <AppText variant="bodyMd" tone="onSurfaceVariant">
                    ({worker.reviewCount} reseñas)
                  </AppText>
                </View>
              </View>
            </View>
            <View style={styles.tags}>
              {worker.specialties.map((specialty) => (
                <View key={specialty} style={styles.tag}>
                  <AppText variant="labelSm">{specialty}</AppText>
                </View>
              ))}
            </View>
            <View style={styles.facts}>
              <View style={styles.fact}>
                <AppText variant="labelSm" tone="onSurfaceVariant">
                  Distritos
                </AppText>
                <AppText variant="labelLg">{worker.districtsLabel}</AppText>
              </View>
              <View style={styles.fact}>
                <AppText variant="labelSm" tone="onSurfaceVariant">
                  Disponibilidad
                </AppText>
                <AppText variant="labelLg" tone="success">
                  {worker.availabilityLabel}
                </AppText>
              </View>
            </View>
          </Card>

          <View style={styles.section}>
            <AppText variant="titleMd" tone="primary">
              Experiencia
            </AppText>
            <AppText variant="bodyMd" tone="onSurfaceVariant">
              {worker.experience}
            </AppText>
          </View>

          {worker.portfolio.length > 0 ? (
            <View style={styles.section}>
              <AppText variant="titleMd" tone="primary">
                Trabajos anteriores
              </AppText>
              <View style={styles.portfolio}>
                {worker.portfolio.map((item) => (
                  <Image
                    key={item.url}
                    source={{ uri: item.url }}
                    style={styles.portfolioImage}
                    accessibilityLabel={item.label}
                  />
                ))}
              </View>
            </View>
          ) : null}

          <View style={styles.section}>
            <AppText variant="titleMd" tone="primary">
              Reseñas recientes
            </AppText>
            {worker.reviews.length === 0 ? (
              <EmptyState title="Todavía no hay reseñas" message="Cuando alguien contrate a este especialista, la reseña aparece aquí." />
            ) : (
              worker.reviews.map((review) => (
                <Card key={review.id}>
                  <View style={styles.reviewHeader}>
                    <AppText variant="labelLg">{review.authorLabel}</AppText>
                    <View style={styles.rating}>
                      <AppIcon name="star" color={colors.warning} size={typography.labelLg.fontSize} />
                      <AppText variant="labelSm">{review.rating.toFixed(1)}</AppText>
                    </View>
                  </View>
                  <AppText variant="bodyMd" tone="onSurfaceVariant">
                    {review.comment}
                  </AppText>
                </Card>
              ))
            )}
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

function createStyles(colors: AppColors) {
  const photo = spacing.section * 2 + spacing.gutterLg;
  const portfolioHeight = spacing.section * 4;
  return StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    body: { gap: spacing.gutterXl },
    identity: { flexDirection: 'row', gap: spacing.gutterLg, alignItems: 'center' },
    photo: {
      width: photo,
      height: photo,
      borderRadius: radius.full,
      borderWidth: 2,
      borderColor: colors.primaryContainer,
    },
    identityCopy: { flex: 1, gap: spacing.gutterXs },
    verified: {
      alignSelf: 'flex-start',
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.gutterXs,
      backgroundColor: colors.verifiedContainer,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterSm,
      paddingVertical: spacing.gutterXs,
    },
    rating: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterXs },
    tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.gutterSm },
    tag: {
      backgroundColor: colors.surfaceContainerLow,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterMd,
      paddingVertical: spacing.gutterXs,
    },
    facts: {
      flexDirection: 'row',
      gap: spacing.gutterMd,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.surfaceContainerLow,
      paddingTop: spacing.gutterSm,
    },
    fact: { flex: 1, gap: spacing.gutterXs },
    section: { gap: spacing.gutterSm },
    portfolio: { flexDirection: 'row', gap: spacing.gutterSm },
    portfolioImage: {
      flex: 1,
      height: portfolioHeight,
      borderRadius: radius.md,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
    },
    reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.gutterSm },
    actions: { flexDirection: 'row', gap: spacing.gutterMd },
    action: { flex: 1 },
  });
}
