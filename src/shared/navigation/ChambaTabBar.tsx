import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon, type AppIconName } from '@/shared/ui/AppIcon';
import { AppText } from '@/shared/ui/AppText';
import { radius, spacing, typography, useChambaTheme, type AppColors } from '@/shared/theme';

type TabBarProps = {
  state: { index: number; routes: readonly { key: string; name: string }[] };
  descriptors: Record<string, { options: { href?: string | null; title?: string } }>;
  navigateToTab: (routeKey: string) => void;
};

const tabIcons: Record<string, AppIconName> = {
  home: 'home',
  explore: 'explore',
  publish: 'add',
  messages: 'chat',
  profile: 'person',
};

const messagesBadge = 2;

export function ChambaTabBar({ state, descriptors, navigateToTab }: TabBarProps) {
  const { colors } = useChambaTheme();
  const insets = useSafeAreaInsets();
  const styles = createStyles(colors, insets.bottom);

  return (
    <View style={styles.bar} accessibilityRole="tablist">
      {state.routes.map((route, index) => {
        const options = descriptors[route.key]?.options;
        if (!options || options.href === null) return null;
        const focused = state.index === index;
        const label = options.title ?? route.name;
        const icon = tabIcons[route.name];
        if (!icon) return null;
        const tone = focused ? colors.primary : colors.onSurfaceVariant;
        const iconColor = route.name === 'publish' ? colors.accentHover : tone;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: focused }}
            onPress={() => {
              if (!focused) navigateToTab(route.key);
            }}
            style={styles.item}>
            <View>
              <AppIcon name={icon} color={iconColor} size={typography.titleMd.fontSize} />
              {route.name === 'messages' ? (
                <View style={styles.badge}>
                  <AppText variant="caption" tone="onAccent">
                    {messagesBadge}
                  </AppText>
                </View>
              ) : null}
            </View>
            <AppText variant="labelSm" tone={focused ? 'primary' : 'onSurfaceVariant'}>
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

function createStyles(colors: AppColors, bottom: number) {
  return StyleSheet.create({
    bar: {
      flexDirection: 'row',
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.outlineVariant,
      backgroundColor: colors.surfaceContainerLowest,
      paddingTop: spacing.gutterSm,
      paddingBottom: bottom + spacing.gutterSm,
      paddingHorizontal: spacing.gutterSm,
    },
    item: { flex: 1, alignItems: 'center', gap: spacing.gutterXs },
    badge: {
      position: 'absolute',
      top: -spacing.gutterSm,
      right: -spacing.gutterMd,
      minWidth: spacing.gutterLg + spacing.gutterXs,
      height: spacing.gutterLg + spacing.gutterXs,
      borderRadius: radius.full,
      backgroundColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.gutterXs,
    },
  });
}
