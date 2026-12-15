import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from 'react-native';
import { Controller } from 'react-hook-form';

import { useRegister } from '@/features/auth/hooks/useRegister';
import type { AccountRole } from '@/features/auth/types/AccountRole';
import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { IconButton, PrimaryButton } from '@/shared/ui/Buttons';
import { CodeField, OptionField, TextField } from '@/shared/ui/Fields';
import { Screen } from '@/shared/ui/Screen';
import { limaDistricts } from '@/shared/constants/districts';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

function formatPhone(digits: string): string {
  const parts = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 9)].filter((part) => part.length > 0);
  return parts.join(' ');
}

export function RegisterScreen() {
  const registration = useRegister();
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  const { form } = registration;
  const errors = form.formState.errors;

  const enter = async () => {
    const accepted = await registration.submit();
    if (accepted) router.replace('/home');
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen
        headerDivider={false}
        header={
          <View style={styles.header}>
            <IconButton label="Volver" icon="back" onPress={() => router.back()} />
            <AppText variant="labelSm" tone="onSurfaceVariant">
              Paso 1 de 2
            </AppText>
          </View>
        }
        footer={
          <View style={styles.footer}>
            <PrimaryButton
              label={registration.isSubmitting ? 'Ingresando…' : 'Ingresar a ChambaYA'}
              onPress={enter}
              disabled={registration.isSubmitting}
            />
            <AppText variant="labelSm" tone="onSurfaceVariant" align="center">
              Luego podrás activar ambos roles desde Mi perfil.
            </AppText>
          </View>
        }>
        <View style={styles.intro}>
          <AppText variant="headlineLg" tone="primary" accessibilityRole="header">
            Bienvenido a ChambaYA
          </AppText>
          <AppText variant="bodyMd" tone="onSurfaceVariant">
            Ingresa rápido con tu celular o correo. Puedes contratar y trabajar desde la misma cuenta.
          </AppText>
        </View>

        <View style={styles.roles}>
          <AppText variant="labelSm">¿Cómo quieres empezar?</AppText>
          <View style={styles.roleRow}>
            <RoleCard
              role="hire"
              selected={registration.role === 'hire'}
              title="Quiero contratar"
              hint="Buscar ayuda o publicar"
              icon="hire"
              onPress={() => registration.setRole('hire')}
            />
            <RoleCard
              role="work"
              selected={registration.role === 'work'}
              title="Quiero trabajar"
              hint="Ofrecer mi oficio"
              icon="build"
              onPress={() => registration.setRole('work')}
            />
          </View>
        </View>

        <View style={styles.form}>
          <Controller
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <TextField
                label="Tu nombre"
                value={field.value}
                onChangeText={field.onChange}
                placeholder="Ej. María Fernanda Quispe"
                error={errors.fullName?.message}
              />
            )}
          />
          <Controller
            control={form.control}
            name="district"
            render={({ field }) => (
              <OptionField
                label="Distrito en Lima o Callao"
                value={field.value}
                options={limaDistricts}
                onChange={field.onChange}
                error={errors.district?.message}
              />
            )}
          />
          <Controller
            control={form.control}
            name="phone"
            render={({ field }) => (
              <TextField
                label="Celular o correo electrónico"
                value={formatPhone(field.value)}
                onChangeText={(value) => field.onChange(value.replace(/\D/g, '').slice(0, 9))}
                keyboardType="phone-pad"
                prefix="+51"
                error={errors.phone?.message}
              />
            )}
          />
          <View style={styles.codeBlock}>
            <Controller
              control={form.control}
              name="code"
              render={({ field }) => (
                <CodeField
                  label="Código de verificación SMS"
                  value={field.value}
                  onChange={field.onChange}
                  onResend={registration.resendCode}
                  error={errors.code?.message}
                />
              )}
            />
            {registration.notice ? (
              <AppText variant="labelSm" tone="success">
                {registration.notice}
              </AppText>
            ) : null}
            {registration.error ? (
              <AppText variant="labelSm" tone="error">
                {registration.error}
              </AppText>
            ) : null}
          </View>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}

function RoleCard({
  role,
  selected,
  title,
  hint,
  icon,
  onPress,
}: {
  role: AccountRole;
  selected: boolean;
  title: string;
  hint: string;
  icon: 'hire' | 'build';
  onPress: () => void;
}) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={role === 'hire' ? 'Quiero contratar' : 'Quiero trabajar'}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.role, selected ? styles.roleSelected : styles.roleIdle]}>
      <AppIcon
        name={icon}
        color={selected ? colors.primary : colors.onSurfaceVariant}
        size={typography.headlineMd.fontSize}
      />
      <AppText variant="labelLg" tone={selected ? 'primary' : 'onSurface'}>
        {title}
      </AppText>
      <AppText variant="labelSm" tone="onSurfaceVariant">
        {hint}
      </AppText>
    </Pressable>
  );
}

function createStyles(colors: AppColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    intro: { gap: spacing.gutterXs },
    roles: { gap: spacing.gutterSm },
    roleRow: { flexDirection: 'row', gap: spacing.gutterMd },
    role: {
      flex: 1,
      gap: spacing.gutterXs,
      padding: spacing.gutterLg,
      borderRadius: radius.lg,
    },
    roleSelected: {
      backgroundColor: colors.primaryContainer,
      borderWidth: 2,
      borderColor: colors.primary,
    },
    roleIdle: {
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
    },
    form: {
      gap: spacing.gutterLg,
      backgroundColor: colors.surfaceContainerLowest,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      borderRadius: radius.lg,
      padding: spacing.gutterLg,
    },
    codeBlock: {
      gap: spacing.gutterXs,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.surfaceContainerLow,
      paddingTop: spacing.gutterXs,
    },
    footer: { gap: spacing.gutterMd },
  });
}
