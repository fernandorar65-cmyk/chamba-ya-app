import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppIcon } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { PrimaryButton, SecondaryButton } from '@/shared/ui/Buttons';
import { Screen } from '@/shared/ui/Screen';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

const heroImage =
  'https://lh3.googleusercontent.com/aida/ALJJyrD_B6EUe7pje7SH8KwYn33VlrB3A1YgP0cfwoxEE-kLYW4UmHx2fpaR1gWOwfFwr7pEOEZ5ageh-5sfYr4mTKuGv4uRT2pb21YjPVL9V2wHj9ph-mi6aYWnsnXaNOD-jrfUszbEePxzK6PB4EsJc5bAeKw14skhFfCGn05_ighhHqVmP5QkCLxJ9nrnh0l42Z2cM5VnS7ca2kMahH2go3B5Jg0EesF_1ptI6SK56CxJhZvoOmSQ_PC4oxCgMw';

export function PresentationScreen() {
  const { colors } = useChambaTheme();
  const styles = createStyles(colors);

  return (
    <Screen
      scroll
      footerDivider={false}
      footer={
        <View style={styles.footer}>
          <PrimaryButton
            label="Buscar trabajadores"
            icon="search"
            onPress={() => router.replace('/home')}
          />
          <SecondaryButton label="Ofrecer mis servicios" icon="work" onPress={() => router.replace('/explore')} />
          <AppText
            variant="labelLg"
            tone="primary"
            align="center"
            accessibilityRole="link"
            onPress={() => router.push('/register')}>
            Iniciar sesión o registrarse
          </AppText>
        </View>
      }>
      <View style={styles.brandRow}>
        <View style={styles.logo}>
          <AppIcon name="brand" color={colors.accent} size={typography.headlineMd.fontSize} />
        </View>
        <AppText variant="headlineMd" tone="primary">
          ChambaYA
        </AppText>
        <View style={styles.city}>
          <AppText variant="labelSm" tone="onSurfaceVariant">
            Lima & Callao
          </AppText>
        </View>
      </View>

      <View style={styles.hero}>
        <Image source={{ uri: heroImage }} style={styles.heroImage} accessibilityLabel="Trabajadores peruanos de ChambaYA" />
        <View style={styles.heroCaption}>
          <View style={styles.verified}>
            <AppIcon name="verified" color={colors.verified} size={typography.titleMd.fontSize} />
            <AppText variant="labelSm">Identidad verificada en cada oficio</AppText>
          </View>
          <AppText variant="labelSm" tone="primary">
            +2,400
          </AppText>
        </View>
      </View>

      <View style={styles.copy}>
        <AppText variant="displayLgMobile" tone="primary" accessibilityRole="header">
          Necesitas a alguien. Encuéntralo aquí
        </AppText>
        <AppText variant="bodyLg" tone="onSurfaceVariant">
          Gasfiteros, electricistas, mudanzas, limpieza y ayudantes de confianza en tu distrito, sin intermediarios ni rodeos.
        </AppText>
      </View>
    </Screen>
  );
}

function createStyles(colors: AppColors) {
  const logo = spacing.section + spacing.gutterSm;
  const heroHeight = spacing.section * 8;
  return StyleSheet.create({
    brandRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.gutterSm },
    logo: {
      width: logo,
      height: logo,
      borderRadius: radius.md,
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    city: {
      marginLeft: 'auto',
      backgroundColor: colors.surfaceContainerLow,
      borderRadius: radius.full,
      paddingHorizontal: spacing.gutterMd,
      paddingVertical: spacing.gutterXs,
    },
    hero: {
      borderRadius: radius.xl,
      overflow: 'hidden',
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.outlineVariant,
      backgroundColor: colors.surfaceContainerLowest,
    },
    heroImage: { width: '100%', height: heroHeight },
    heroCaption: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.gutterSm,
      padding: spacing.gutterLg,
      backgroundColor: colors.surfaceContainerLowest,
    },
    verified: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.gutterSm },
    copy: { gap: spacing.gutterMd },
    footer: { gap: spacing.gutterMd },
  });
}
