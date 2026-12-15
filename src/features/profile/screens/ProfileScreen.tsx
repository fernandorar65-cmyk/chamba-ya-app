import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ProfileMenuRow } from '@/features/profile/components/ProfileMenuRow';
import { useMemberProfile } from '@/features/profile/hooks/useMemberProfile';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { IconButton } from '@/shared/ui/Buttons';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

type ProfileMode = 'client' | 'worker';

export function ProfileScreen() {
  const member = useMemberProfile();
  const [mode, setMode] = useState<ProfileMode>('client');
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const profile = member.profile;

  return (
    <Screen reserveBottomInset={false}>
      <View style={styles.header}>
        <AppText variant="headlineMd" tone="primary" accessibilityRole="header">
          Mi perfil
        </AppText>
        <IconButton label="Configuración" icon="settings" onPress={() => undefined} />
      </View>

      {member.status === 'loading' ? <LoadingState label="Cargando tu perfil…" /> : null}
      {member.status === 'error' && member.errorMessage ? (
        <ErrorState message={member.errorMessage} onRetry={member.reload} />
      ) : null}
      {member.status === 'ready' && !profile ? (
        <EmptyState title="No encontramos tu perfil" message="Vuelve a ingresar para cargar tu cuenta." />
      ) : null}
      {member.status === 'ready' && profile ? (
        <View style={styles.body}>
          <View style={styles.identity}>
            <Image source={{ uri: profile.photoUrl }} style={styles.photo} accessibilityLabel={profile.fullName} />
            <View style={styles.identityCopy}>
              <AppText variant="titleMd" tone="primary">
                {profile.fullName}
              </AppText>
              <AppText variant="bodyMd" tone="onSurfaceVariant">
                {profile.districtLabel} · {profile.phoneLabel}
              </AppText>
              {profile.verified ? (
                <View style={styles.verified}>
                  <AppIcon name="verified" color={colors.verified} size={typography.labelLg.fontSize} />
                  <AppText variant="labelSm" tone="verified">
                    Cuenta verificada
                  </AppText>
                </View>
              ) : null}
            </View>
          </View>

          <View style={styles.switcher}>
            <ModeButton label="Como cliente" selected={mode === 'client'} onPress={() => setMode('client')} />
            <ModeButton label="Como trabajador" selected={mode === 'worker'} onPress={() => setMode('worker')} />
          </View>

          {mode === 'client' ? (
            <View style={styles.menu}>
              <ProfileMenuRow
                icon="workHistory"
                iconColor={colors.primary}
                label="Mis trabajos publicados"
                onPress={() => {
                  if (profile.publishedJobId) router.push(`/jobs/${profile.publishedJobId}`);
                }}
              />
              <ProfileMenuRow
                icon="favorite"
                iconColor={colors.accentHover}
                label="Especialistas favoritos"
                onPress={() => router.push({ pathname: '/search', params: { query: '' } })}
              />
              <ProfileMenuRow
                icon="star"
                iconColor={colors.warning}
                label="Historial y calificaciones"
                onPress={() => {
                  if (profile.workerId) router.push(`/workers/${profile.workerId}`);
                }}
              />
            </View>
          ) : (
            <View style={styles.menu}>
              <View style={styles.workerBanner}>
                <View style={styles.bannerCopy}>
                  <AppText variant="titleMd" tone="primary">
                    Perfil de trabajador activo
                  </AppText>
                  <AppText variant="bodyMd" tone="onSurfaceVariant">
                    Edita tus oficios, fotos y distritos donde trabajas.
                  </AppText>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Editar perfil de trabajador"
                  onPress={() => router.push('/work-profile')}
                  style={styles.edit}>
                  <AppText variant="labelSm" tone="onAccent">
                    Editar
                  </AppText>
                </Pressable>
              </View>
              <ProfileMenuRow
                icon="brand"
                iconColor={colors.primary}
                label="Especialidades y descripción"
                onPress={() => router.push('/work-profile')}
              />
              <ProfileMenuRow
                icon="photos"
                iconColor={colors.primary}
                label="Portafolio de trabajos"
                onPress={() => router.push('/work-profile')}
              />
              <ProfileMenuRow
                icon="map"
                iconColor={colors.primary}
                label="Disponibilidad y cobertura"
                onPress={() => router.push('/work-profile')}
              />
            </View>
          )}
        </View>
      ) : null}
    </Screen>
  );
}

function ModeButton({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.mode, selected ? styles.modeSelected : null]}>
      <AppText variant="labelLg" tone={selected ? 'primary' : 'onSurfaceVariant'} align="center">
        {label}
      </AppText>
    </Pressable>
  );
}

function createStyles(colors: AppColors) {
  const photo = spacing.section * 2;
  return StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    body: { gap: spacing.gutterXl },
    identity: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.gutterMd,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterLg,
    },
    photo: { width: photo, height: photo, borderRadius: radius.full },
    identityCopy: { flex: 1, gap: spacing.gutterXs },
    verified: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterXs, marginTop: spacing.gutterXs },
    switcher: {
      flexDirection: 'row',
      gap: spacing.gutterXs,
      backgroundColor: colors.surfaceContainerLow,
      borderRadius: radius.lg,
      padding: spacing.gutterXs,
    },
    mode: { flex: 1, borderRadius: radius.md, paddingVertical: spacing.gutterSm },
    modeSelected: { backgroundColor: colors.surfaceContainerLowest },
    menu: { gap: spacing.gutterSm },
    workerBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.gutterMd,
      backgroundColor: colors.primaryContainer,
      borderRadius: radius.lg,
      padding: spacing.gutterLg,
    },
    bannerCopy: { flex: 1, gap: spacing.gutterXs },
    edit: {
      backgroundColor: colors.accent,
      borderRadius: radius.md,
      paddingHorizontal: spacing.gutterMd,
      paddingVertical: spacing.gutterSm,
    },
  });
}
