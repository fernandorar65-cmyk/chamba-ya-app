import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing, useChambaTheme, type AppColors } from '@/shared/theme';

type ScreenProps = {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  scroll?: boolean;
  headerDivider?: boolean;
  footerDivider?: boolean;
  reserveBottomInset?: boolean;
  fill?: boolean;
};

export function Screen({
  children,
  header,
  footer,
  scroll = true,
  headerDivider = true,
  footerDivider = true,
  reserveBottomInset = true,
  fill = false,
}: ScreenProps) {
  const { colors } = useChambaTheme();
  const insets = useSafeAreaInsets();
  const styles = createStyles(
    colors,
    insets.top,
    reserveBottomInset ? insets.bottom : 0,
    headerDivider,
    footerDivider,
    Boolean(header),
    fill,
  );

  return (
    <View style={styles.screen}>
      {header ? <View style={styles.header}>{header}</View> : null}
      {scroll ? (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={styles.content}>{children}</View>
      )}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </View>
  );
}

function createStyles(
  colors: AppColors,
  top: number,
  bottom: number,
  headerDivider: boolean,
  footerDivider: boolean,
  hasHeader: boolean,
  fill: boolean,
) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.surface },
    header: {
      paddingTop: top + spacing.gutterLg,
      paddingHorizontal: spacing.pageMargin,
      paddingBottom: spacing.gutterMd,
      borderBottomWidth: headerDivider ? StyleSheet.hairlineWidth : 0,
      borderBottomColor: colors.outlineVariant,
      backgroundColor: colors.surface,
      gap: spacing.gutterMd,
    },
    content: {
      flex: fill ? 1 : undefined,
      paddingHorizontal: spacing.pageMargin,
      paddingTop: hasHeader ? spacing.gutterLg : top + spacing.gutterLg,
      paddingBottom: fill ? spacing.gutterMd : spacing.section + bottom,
      gap: spacing.gutterXl,
    },
    footer: {
      paddingHorizontal: spacing.pageMargin,
      paddingTop: spacing.gutterMd,
      paddingBottom: bottom + spacing.gutterMd,
      borderTopWidth: footerDivider ? StyleSheet.hairlineWidth : 0,
      borderTopColor: colors.outlineVariant,
      backgroundColor: footerDivider ? colors.surfaceContainerLowest : colors.surface,
      gap: spacing.gutterMd,
    },
  });
}
