import * as Haptics from 'expo-haptics';
import { router, usePathname, type Href } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import React, { useState } from 'react';
import { Linking, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ArenaLogo } from '@/components/site/logo';
import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { WHATSAPP_URL } from '@/lib/site-content';

const DRAWER_LINKS: { label: string; href: Href }[] = [
  { label: 'Home', href: '/' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Energy router', href: '/energy-router' },
  { label: 'About us', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Estate check', href: '/estate-check' },
  { label: 'Express interest', href: '/express-interest' },
  { label: 'Privacy', href: '/privacy' },
];

export function SiteHeader() {
  const theme = useTheme();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  if (process.env.EXPO_OS === 'web') {
    return null;
  }

  const navigate = (href: Href) => {
    setMenuOpen(false);
    if (process.env.EXPO_OS !== 'web') {
      Haptics.selectionAsync().catch(() => {});
    }
    router.push(href);
  };

  return (
    <>
      <View
        style={[
          styles.header,
          {
            backgroundColor: theme.background,
            borderBottomColor: theme.border,
          },
        ]}>
        <Pressable onPress={() => navigate('/')} accessibilityLabel="ARENA Home">
          <ArenaLogo tone="dark" />
        </Pressable>

        <View style={styles.actions}>
          <Pressable
            onPress={() => Linking.openURL(WHATSAPP_URL)}
            accessibilityLabel="Chat on WhatsApp"
            style={[
              styles.iconBtn,
              { borderColor: theme.border, backgroundColor: theme.card },
            ]}>
            <SymbolView
              name={{ ios: 'message.fill', android: 'chat', web: 'chat' }}
              size={18}
              tintColor={theme.accent}
            />
          </Pressable>

          <Pressable
            onPress={() => setMenuOpen(true)}
            accessibilityLabel="Open navigation menu"
            style={[
              styles.iconBtn,
              { borderColor: theme.borderStrong, backgroundColor: theme.primary },
            ]}>
            <SymbolView
              name={{ ios: 'line.3.horizontal', android: 'menu', web: 'menu' }}
              size={20}
              tintColor={theme.primaryForeground}
            />
          </Pressable>
        </View>
      </View>

      <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
        <View style={styles.drawerBackdrop}>
          <View
            style={[
              styles.drawer,
              { backgroundColor: theme.background, borderColor: theme.ink },
            ]}>
            <View style={[styles.drawerHeader, { borderBottomColor: theme.border }]}>
              <ArenaLogo tone="dark" />
              <Pressable onPress={() => setMenuOpen(false)} hitSlop={10} accessibilityLabel="Close menu">
                <SymbolView
                  name={{ ios: 'xmark', android: 'close', web: 'close' }}
                  size={22}
                  tintColor={theme.text}
                />
              </Pressable>
            </View>

            <ScrollView contentContainerStyle={styles.drawerBody}>
              {DRAWER_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Pressable
                    key={String(item.href)}
                    onPress={() => navigate(item.href)}
                    style={[
                      styles.drawerRow,
                      {
                        borderBottomColor: theme.border,
                        backgroundColor: active ? theme.secondary : 'transparent',
                      },
                    ]}>
                    <ThemedText
                      type="displaySm"
                      style={{ color: active ? theme.accent : theme.text }}>
                      {item.label}
                    </ThemedText>
                    <ThemedText style={[styles.arrow, { color: theme.textSecondary }]}>
                      →
                    </ThemedText>
                  </Pressable>
                );
              })}

              <View style={styles.drawerCta}>
                <ArenaButton
                  label="Contact us"
                  variant="lime"
                  size="xl"
                  fullWidth
                  onPress={() => navigate('/contacts')}
                />
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  drawerBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(9, 22, 16, 0.72)',
    justifyContent: 'flex-start',
  },
  drawer: {
    borderBottomWidth: 2,
    maxHeight: '88%',
  },
  drawerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  drawerBody: {
    paddingBottom: 24,
  },
  drawerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  arrow: {
    fontFamily: Fonts.monoSemi,
    fontSize: 16,
  },
  drawerCta: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
});
