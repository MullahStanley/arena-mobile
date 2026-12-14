import { router, type Href } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ARENA_GH2 } from '@/data/arena-content';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const NAV_ITEMS: { label: string; href: Href }[] = [
  { label: 'About', href: '/about' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contacts', href: '/contacts' },
];

/**
 * Top navigation bar for native mobile Home view (web uses the top AppTabs bar).
 */
export function MobileNavbar() {
  const theme = useTheme();

  if (Platform.OS === 'web') {
    return null;
  }

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
        },
      ]}>
      <View style={styles.brandRow}>
        <View style={[styles.logoBadge, { backgroundColor: theme.primary }]}>
          <SymbolView
            name={{ ios: 'leaf.fill', android: 'eco', web: 'eco' }}
            size={15}
            tintColor={theme.textOnGreen}
          />
        </View>
        <View>
          <ThemedText type="smallBold" style={{ color: theme.text }}>
            Arena
          </ThemedText>
          <ThemedText style={[styles.subBrand, { color: theme.primary }]}>{ARENA_GH2}</ThemedText>
        </View>
      </View>

      <View style={styles.linksRow}>
        {NAV_ITEMS.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => router.push(item.href)}
            style={({ pressed }) => [
              styles.navChip,
              { backgroundColor: theme.backgroundElement, borderColor: theme.border },
              pressed && styles.pressed,
            ]}>
            <ThemedText type="smallBold" style={[styles.navChipText, { color: theme.badgeText }]}>
              {item.label}
            </ThemedText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.two,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 2,
    borderRadius: Spacing.three,
    borderWidth: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  logoBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subBrand: {
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 13,
  },
  linksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
  },
  navChip: {
    paddingHorizontal: Spacing.two + 2,
    paddingVertical: Spacing.one + 2,
    borderRadius: 999,
    borderWidth: 1,
  },
  navChipText: {
    fontSize: 13,
  },
  pressed: {
    opacity: 0.72,
  },
});
