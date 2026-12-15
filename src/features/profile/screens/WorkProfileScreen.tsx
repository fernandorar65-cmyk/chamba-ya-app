import { Image } from 'expo-image';
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from 'react-native';
import { Controller } from 'react-hook-form';

import { useWorkProfileEditor } from '@/features/profile/hooks/useWorkProfileEditor';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { IconButton, PrimaryButton } from '@/shared/ui/Buttons';
import { TextField } from '@/shared/ui/Fields';
import { EmptyState, ErrorState, LoadingState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

export function WorkProfileScreen() {
  const editor = useWorkProfileEditor();
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const profile = editor.profile;
  const specialtyIds = editor.form.watch('specialtyIds');
  const districtIds = editor.form.watch('districtIds');

  const save = async () => {
    const workerId = await editor.save();
    if (workerId) router.push(`/workers/${workerId}`);
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen
        header={
          <View style={styles.header}>
            <IconButton label="Volver" icon="back" onPress={() => router.back()} />
            <AppText variant="titleMd" tone="primary" accessibilityRole="header">
              Perfil de trabajador
            </AppText>
            <View style={styles.headerSpacer} />
          </View>
        }>
        {editor.status === 'loading' ? <LoadingState label="Cargando tu perfil de trabajador…" /> : null}
        {editor.status === 'error' && editor.errorMessage ? (
          <ErrorState message={editor.errorMessage} onRetry={editor.reload} />
        ) : null}
        {editor.status === 'ready' && !profile ? (
          <EmptyState
            title="Aún no tienes perfil de trabajador"
            message="Cuando actives el modo trabajador, vas a poder editar oficios, fotos y distritos."
          />
        ) : null}
        {editor.status === 'ready' && profile ? (
          <View style={styles.body}>
            <View style={styles.photoCard}>
              <Image source={{ uri: profile.photoUrl }} style={styles.photo} accessibilityLabel="Foto de perfil" />
              <View style={styles.photoCopy}>
                <AppText variant="titleMd">Foto de perfil</AppText>
                <AppText variant="bodyMd" tone="onSurfaceVariant">
                  Una foto clara genera más confianza.
                </AppText>
                <Pressable accessibilityRole="button" accessibilityLabel="Cambiar foto" onPress={editor.requestPhotoChange}>
                  <AppText variant="labelSm" tone="primary">
                    Cambiar foto
                  </AppText>
                </Pressable>
                {editor.photoMessage ? (
                  <AppText variant="labelSm" tone="onSurfaceVariant">
                    {editor.photoMessage}
                  </AppText>
                ) : null}
              </View>
            </View>

            <View style={styles.group}>
              <AppText variant="labelSm">Especialidades (selecciona las tuyas)</AppText>
              <View style={styles.chips}>
                {profile.specialties.length === 0 ? (
                  <AppText variant="bodyMd" tone="onSurfaceVariant">
                    El servidor todavía no envió especialidades.
                  </AppText>
                ) : (
                  profile.specialties.map((option) => (
                    <ChoiceChip
                      key={option.id}
                      label={specialtyIds.includes(option.id) ? `${option.label} ✓` : option.label}
                      selected={specialtyIds.includes(option.id)}
                      tone="solid"
                      onPress={() => editor.toggleSpecialty(option.id)}
                    />
                  ))
                )}
              </View>
              {editor.form.formState.errors.specialtyIds?.message ? (
                <AppText variant="labelSm" tone="error">
                  {editor.form.formState.errors.specialtyIds.message}
                </AppText>
              ) : null}
            </View>

            <View style={styles.group}>
              <AppText variant="labelSm">Distritos de cobertura</AppText>
              <View style={styles.chips}>
                {profile.districts.length === 0 ? (
                  <AppText variant="bodyMd" tone="onSurfaceVariant">
                    El servidor todavía no envió distritos.
                  </AppText>
                ) : (
                  profile.districts.map((option) => (
                    <ChoiceChip
                      key={option.id}
                      label={districtIds.includes(option.id) ? `${option.label} ✓` : option.label}
                      selected={districtIds.includes(option.id)}
                      tone="soft"
                      onPress={() => editor.toggleDistrict(option.id)}
                    />
                  ))
                )}
              </View>
              {editor.form.formState.errors.districtIds?.message ? (
                <AppText variant="labelSm" tone="error">
                  {editor.form.formState.errors.districtIds.message}
                </AppText>
              ) : null}
            </View>

            <Controller
              control={editor.form.control}
              name="experience"
              render={({ field }) => (
                <TextField
                  label="Descripción de tu experiencia"
                  value={field.value}
                  onChangeText={field.onChange}
                  multiline
                  error={editor.form.formState.errors.experience?.message}
                />
              )}
            />

            <View style={styles.portfolio}>
              <AppText variant="labelSm">Fotos de trabajos anteriores</AppText>
              <View style={styles.portfolioRow}>
                {profile.portfolio.map((item) => (
                  <Image
                    key={item.url}
                    source={{ uri: item.url }}
                    style={styles.portfolioImage}
                    accessibilityLabel={item.label}
                  />
                ))}
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Subir foto de un trabajo"
                  onPress={editor.requestPhotoChange}
                  style={styles.upload}>
                  <AppIcon name="addPhoto" color={colors.onSurfaceVariant} size={typography.titleMd.fontSize} />
                  <AppText variant="labelSm" tone="onSurfaceVariant">
                    Subir
                  </AppText>
                </Pressable>
              </View>
            </View>

            <View style={styles.availability}>
              <View style={styles.availabilityCopy}>
                <AppText variant="labelLg">Disponibilidad</AppText>
                <AppText variant="bodyMd" tone="onSurfaceVariant">
                  {profile.availabilityLabel}
                </AppText>
              </View>
              {profile.active ? (
                <View style={styles.active}>
                  <AppText variant="labelSm" tone="onSuccessContainer">
                    Activo
                  </AppText>
                </View>
              ) : null}
            </View>

            {editor.error ? (
              <AppText variant="labelSm" tone="error">
                {editor.error}
              </AppText>
            ) : null}
            <PrimaryButton label={editor.isSaving ? 'Guardando…' : 'Guardar cambios'} onPress={save} disabled={editor.isSaving} />
          </View>
        ) : null}
      </Screen>
    </KeyboardAvoidingView>
  );
}

function ChoiceChip({
  label,
  selected,
  tone,
  onPress,
}: {
  label: string;
  selected: boolean;
  tone: 'solid' | 'soft';
  onPress: () => void;
}) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const selectedStyle = tone === 'solid' ? styles.chipSolid : styles.chipSoft;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, selected ? selectedStyle : styles.chipIdle]}>
      <AppText variant="labelSm" tone={selected && tone === 'solid' ? 'onPrimary' : selected ? 'primary' : 'onSurface'}>
        {label}
      </AppText>
    </Pressable>
  );
}

function createStyles(colors: AppColors) {
  const photo = spacing.section * 2;
  const tile = spacing.section * 3;
  return StyleSheet.create({
    flex: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    headerSpacer: { width: spacing.gutterXl + spacing.gutterLg },
    body: { gap: spacing.gutterXl },
    photoCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.gutterLg,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterLg,
    },
    photo: { width: photo, height: photo, borderRadius: radius.full },
    photoCopy: { flex: 1, gap: spacing.gutterXs },
    group: { gap: spacing.gutterSm },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.gutterSm },
    chip: {
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterMd,
      paddingVertical: spacing.gutterXs,
    },
    chipIdle: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
    },
    chipSolid: { backgroundColor: colors.primary },
    chipSoft: {
      backgroundColor: colors.primaryContainer,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    portfolio: { gap: spacing.gutterSm },
    portfolioRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.gutterSm },
    portfolioImage: { width: tile, height: tile, borderRadius: radius.md },
    upload: {
      width: tile,
      height: tile,
      borderRadius: radius.md,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: colors.outlineVariant,
      backgroundColor: colors.surfaceContainerLow,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.gutterXs,
    },
    availability: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.gutterMd,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterLg,
    },
    availabilityCopy: { flex: 1, gap: spacing.gutterXs },
    active: {
      backgroundColor: colors.successContainer,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterSm,
      paddingVertical: spacing.gutterXs,
    },
  });
}
