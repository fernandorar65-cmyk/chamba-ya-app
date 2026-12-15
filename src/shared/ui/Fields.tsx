import { useState } from 'react';
import { Modal, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/shared/ui/AppText';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

type TextFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  error?: string;
  keyboardType?: 'default' | 'number-pad' | 'phone-pad';
  multiline?: boolean;
  prefix?: string;
};

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType = 'default',
  multiline = false,
  prefix,
}: TextFieldProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors, Boolean(error));
  return (
    <View style={styles.field}>
      <AppText variant="labelSm">{label}</AppText>
      {prefix ? (
        <View style={styles.row}>
          <View style={styles.prefix}>
            <AppText variant="labelLg">{prefix}</AppText>
          </View>
          <TextInput
            accessibilityLabel={label}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={colors.onSurfaceVariant}
            keyboardType={keyboardType}
            multiline={multiline}
            style={[styles.input, styles.inputText, styles.inputFlex, multiline && styles.multiline]}
          />
        </View>
      ) : (
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.onSurfaceVariant}
          keyboardType={keyboardType}
          multiline={multiline}
          style={[styles.input, styles.inputText, multiline && styles.multiline]}
        />
      )}
      {error ? (
        <AppText variant="labelSm" tone="error">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

type OptionFieldProps = {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  error?: string;
};

export function OptionField({ label, value, options, onChange, error }: OptionFieldProps) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors, Boolean(error));
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.field}>
      <AppText variant="labelSm">{label}</AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => setOpen(true)}
        style={styles.input}>
        <AppText variant="bodyMd">{value}</AppText>
      </Pressable>
      {error ? (
        <AppText variant="labelSm" tone="error">
          {error}
        </AppText>
      ) : null}
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={styles.modal}>
          <Pressable accessibilityLabel="Cerrar opciones" style={styles.backdrop} onPress={() => setOpen(false)} />
          <View style={styles.sheet}>
            <AppText variant="titleMd" tone="primary">
              {label}
            </AppText>
            {options.map((option) => (
              <Pressable
                key={option}
                accessibilityRole="button"
                accessibilityLabel={option}
                onPress={() => {
                  onChange(option);
                  setOpen(false);
                }}
                style={styles.option}>
                <AppText variant="bodyLg" tone={option === value ? 'primary' : 'onSurface'}>
                  {option}
                </AppText>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
}

export function CodeField({
  label,
  value,
  onChange,
  error,
  onResend,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  onResend: () => void;
}) {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors, Boolean(error));
  const digits = Array.from({ length: 4 }, (_, index) => value[index] ?? '');

  return (
    <View style={styles.field}>
      <View style={styles.codeHeader}>
        <AppText variant="labelSm">{label}</AppText>
        <Pressable accessibilityRole="button" accessibilityLabel="Reenviar código" onPress={onResend}>
          <AppText variant="labelSm" tone="primary">
            Reenviar
          </AppText>
        </Pressable>
      </View>
      <View style={styles.codeRow}>
        {digits.map((digit, index) => (
          <TextInput
            key={index}
            accessibilityLabel={`Dígito ${index + 1} del código`}
            value={digit}
            maxLength={1}
            keyboardType="number-pad"
            onChangeText={(next) => {
              const chars = digits.slice();
              chars[index] = next.replace(/\D/g, '').slice(-1);
              onChange(chars.join(''));
            }}
            style={[styles.codeInput, digit ? styles.codeFilled : null]}
          />
        ))}
      </View>
      {error ? (
        <AppText variant="labelSm" tone="error">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

function createStyles(colors: AppColors, invalid: boolean) {
  return StyleSheet.create({
    field: { gap: spacing.gutterXs },
    row: { flexDirection: 'row', gap: spacing.gutterSm },
    prefix: {
      justifyContent: 'center',
      paddingHorizontal: spacing.gutterMd,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      backgroundColor: colors.surfaceContainerLow,
    },
    input: {
      borderWidth: 1,
      borderColor: invalid ? colors.error : colors.outlineVariant,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      paddingHorizontal: spacing.gutterLg,
      paddingVertical: spacing.gutterMd,
    },
    inputFlex: { flex: 1 },
    inputText: { ...typography.bodyMd, color: colors.onSurface },
    multiline: { minHeight: spacing.section * 3, textAlignVertical: 'top' },
    codeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    codeRow: { flexDirection: 'row', gap: spacing.gutterSm },
    codeInput: {
      ...typography.monoCode,
      flex: 1,
      textAlign: 'center',
      color: colors.primary,
      borderWidth: 1,
      borderColor: colors.outlineVariant,
      borderRadius: radius.md,
      backgroundColor: colors.surface,
      paddingVertical: spacing.gutterSm,
    },
    codeFilled: { borderColor: colors.primary },
    modal: { flex: 1, justifyContent: 'flex-end' },
    backdrop: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.scrim,
      opacity: 0.45,
    },
    sheet: {
      gap: spacing.gutterSm,
      padding: spacing.gutterXl,
      borderTopLeftRadius: radius.xl,
      borderTopRightRadius: radius.xl,
      backgroundColor: colors.surfaceContainerLowest,
    },
    option: { paddingVertical: spacing.gutterMd },
  });
}
