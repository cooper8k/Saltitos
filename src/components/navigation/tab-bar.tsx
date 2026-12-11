import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { Layout } from '@/constants/layout';
import { useAppTheme } from '@/context/app-theme';
import { withAlpha } from '@/lib/color';

import { TABS } from './tabs-config';

/** Barra inferior con las 4 secciones. */
export function TabBar({ state, navigateToTab, insets }: BottomTabBarProps) {
  const { colors } = useAppTheme();

  return (
    <View
      style={[
        styles.bar,
        { backgroundColor: colors.background, borderTopColor: colors.line, paddingBottom: Math.max(6, insets.bottom) },
      ]}>
      <View accessibilityRole="tablist" style={styles.inner}>
        {state.routes.map((route, index) => {
          const tab = TABS.find((t) => t.name === route.name);
          if (!tab) return null;
          const focused = index === state.index;
          const color = focused ? colors.ink : colors.muted;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              onPress={() => navigateToTab(route.key)}
              style={[styles.tab, focused && { backgroundColor: withAlpha(colors.heat, 0.3) }]}>
              <Icon name={tab.icon} color={color} />
              <AppText font="bold" size={12} color={color} numberOfLines={1}>
                {tab.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { borderTopWidth: 1.5, paddingTop: 6, paddingHorizontal: 6, alignItems: 'center' },
  inner: { flexDirection: 'row', width: '100%', maxWidth: Layout.maxContentWidth },
  tab: { flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center', gap: 2, borderRadius: 12 },
});
