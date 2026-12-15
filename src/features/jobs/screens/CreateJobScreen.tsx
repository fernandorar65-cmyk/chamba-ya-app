import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { Controller } from 'react-hook-form';

import { useCreateJob } from '@/features/jobs/hooks/useCreateJob';
import {
  jobCategories,
  jobDistricts,
  jobDurations,
  jobSpecialties,
  workerCounts,
} from '@/features/jobs/utils/createJobSchema';
import { AppText } from '@/shared/ui/AppText';
import { IconButton } from '@/shared/ui/Buttons';
import { OptionField, TextField } from '@/shared/ui/Fields';
import { PrimaryButton } from '@/shared/ui/Buttons';
import { Screen } from '@/shared/ui/Screen';
import { radius, spacing, useChambaTheme, type AppColors } from '@/shared/theme';

export function CreateJobScreen() {
  const { form, submit, isSubmitting, error } = useCreateJob();
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const errors = form.formState.errors;

  const publish = async () => {
    const jobId = await submit();
    if (jobId) router.push(`/jobs/${jobId}`);
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen
        reserveBottomInset={false}
        header={
          <View style={styles.header}>
            <View style={styles.copy}>
              <AppText variant="headlineMd" tone="primary" accessibilityRole="header">
                Publicar trabajo
              </AppText>
              <AppText variant="labelSm" tone="onSurfaceVariant">
                Recibe postulaciones de especialistas cerca
              </AppText>
            </View>
            <IconButton label="Cerrar" icon="close" onPress={() => router.navigate('/home')} />
          </View>
        }>
        <View style={styles.form}>
          <Controller
            control={form.control}
            name="title"
            render={({ field }) => (
              <TextField label="Título del trabajo" value={field.value} onChangeText={field.onChange} error={errors.title?.message} />
            )}
          />
          <Controller
            control={form.control}
            name="description"
            render={({ field }) => (
              <TextField
                label="Descripción"
                value={field.value}
                onChangeText={field.onChange}
                multiline
                error={errors.description?.message}
              />
            )}
          />
          <View style={styles.pair}>
            <View style={styles.cell}>
              <Controller
                control={form.control}
                name="category"
                render={({ field }) => (
                  <OptionField label="Categoría" value={field.value} options={jobCategories} onChange={field.onChange} error={errors.category?.message} />
                )}
              />
            </View>
            <View style={styles.cell}>
              <Controller
                control={form.control}
                name="specialty"
                render={({ field }) => (
                  <OptionField label="Especialidad" value={field.value} options={jobSpecialties} onChange={field.onChange} error={errors.specialty?.message} />
                )}
              />
            </View>
          </View>
          <View style={styles.pair}>
            <View style={styles.cell}>
              <Controller
                control={form.control}
                name="workerCount"
                render={({ field }) => (
                  <OptionField label="Trabajadores" value={field.value} options={workerCounts} onChange={field.onChange} error={errors.workerCount?.message} />
                )}
              />
            </View>
            <View style={styles.cell}>
              <Controller
                control={form.control}
                name="district"
                render={({ field }) => (
                  <OptionField label="Distrito" value={field.value} options={jobDistricts} onChange={field.onChange} error={errors.district?.message} />
                )}
              />
            </View>
          </View>
          <View style={styles.pair}>
            <View style={styles.cell}>
              <Controller
                control={form.control}
                name="schedule"
                render={({ field }) => (
                  <TextField label="Fecha y horario" value={field.value} onChangeText={field.onChange} error={errors.schedule?.message} />
                )}
              />
            </View>
            <View style={styles.cell}>
              <Controller
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <OptionField label="Duración est." value={field.value} options={jobDurations} onChange={field.onChange} error={errors.duration?.message} />
                )}
              />
            </View>
          </View>
          <Controller
            control={form.control}
            name="budgetSoles"
            render={({ field }) => (
              <TextField
                label="Presupuesto referencial (S/)"
                value={field.value}
                onChangeText={field.onChange}
                keyboardType="number-pad"
                prefix="S/"
                error={errors.budgetSoles?.message}
              />
            )}
          />
          <AppText variant="labelSm" tone="onSurfaceVariant">
            Sirve de referencia; puedes acordar el monto final por chat.
          </AppText>
        </View>
        {error ? (
          <AppText variant="labelSm" tone="error">
            {error}
          </AppText>
        ) : null}
        <PrimaryButton label={isSubmitting ? 'Publicando…' : 'Publicar'} onPress={publish} disabled={isSubmitting} />
      </Screen>
    </KeyboardAvoidingView>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.gutterMd },
    copy: { flex: 1, gap: spacing.gutterXs },
    form: {
      gap: spacing.gutterLg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      backgroundColor: colors.surfaceContainerLowest,
      padding: spacing.gutterLg,
    },
    pair: { flexDirection: 'row', gap: spacing.gutterMd },
    cell: { flex: 1 },
  });
}
