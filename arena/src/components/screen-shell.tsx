import type { PropsWithChildren } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ScreenShellProps = PropsWithChildren<{
  /** Extra top padding when native top header is present. */
  hasNativeHeader?: boolean;
}>;

/**
 * Shared responsive scroll container with platform-aware safe area and navbar spacing.
 */
export function ScreenShell({ children, hasNativeHeader = false }: ScreenShellProps) {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();

  const topPadding = Platform.select({
    web: 84,
    default: hasNativeHeader ? safeAreaInsets.top + Spacing.two : safeAreaInsets.top + Spacing.three,
  });

  const bottomPadding = Platform.select({
    web: Spacing.five,
    default: safeAreaInsets.bottom + BottomTabInset + Spacing.four,
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentContainerStyle={[
        styles.contentContainer,
        {
          paddingTop: topPadding,
          paddingBottom: bottomPadding,
          paddingLeft: Math.max(safeAreaInsets.left, Spacing.three),
          paddingRight: Math.max(safeAreaInsets.right, Spacing.three),
        },
      ]}
      keyboardShouldPersistTaps="handled">
      <View style={styles.inner}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.five,
  },
});
