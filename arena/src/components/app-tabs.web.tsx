import { Link } from 'expo-router';
import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  type TabTriggerSlotProps,
  type TabListProps,
} from 'expo-router/ui';
import { Pressable, StyleSheet, View } from 'react-native';

import { ArenaLogo } from '@/components/site/logo';
import { ThemedText } from '@/components/themed-text';
import { Fonts, MaxContentWidth } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="index" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="how-it-works" href="/how-it-works" asChild>
            <TabButton>How it works</TabButton>
          </TabTrigger>
          <TabTrigger name="energy-router" href="/energy-router" asChild>
            <TabButton>Energy router</TabButton>
          </TabTrigger>
          <TabTrigger name="about" href="/about" asChild>
            <TabButton>About us</TabButton>
          </TabTrigger>
          <TabTrigger name="faq" href="/faq" asChild>
            <TabButton>FAQ</TabButton>
          </TabTrigger>
          <TabTrigger name="contacts" href="/contacts" asChild>
            <TabButton>Contact us</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({ children, isFocused, ref: _ref, ...props }: TabTriggerSlotProps) {
  const theme = useTheme();

  return (
    <Pressable {...props}>
      <View
        style={[
          styles.tabButtonView,
          isFocused
            ? { borderBottomWidth: 2, borderBottomColor: theme.primary }
            : { borderBottomWidth: 2, borderBottomColor: 'transparent' },
        ]}>
        <ThemedText
          style={[
            styles.tabLabel,
            { color: isFocused ? theme.text : theme.textSecondary },
          ]}>
          {children}
        </ThemedText>
      </View>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  const theme = useTheme();

  return (
    <View
      {...props}
      style={[
        styles.tabListContainer,
        { backgroundColor: theme.background, borderBottomColor: theme.border },
      ]}>
      <View style={styles.innerContainer}>
        <Link href="/" asChild>
          <Pressable>
            <ArenaLogo tone="dark" />
          </Pressable>
        </Link>
        <View style={styles.linksRow}>{props.children}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tabListContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    borderBottomWidth: 1,
    alignItems: 'center',
    zIndex: 50,
  },
  innerContainer: {
    width: '100%',
    maxWidth: MaxContentWidth,
    height: 68,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  linksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flexWrap: 'wrap',
  },
  tabButtonView: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  tabLabel: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
});
