import { router } from 'expo-router';
import React from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { NewsletterSignup } from '@/components/site/forms';
import { ArenaLogo } from '@/components/site/logo';
import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { CONTACT, NEWSLETTER_REMOVAL_URL, SOCIALS } from '@/lib/site-content';

const EXPLORE_LINKS = [
  { label: 'How it works', route: '/how-it-works' },
  { label: 'Energy router', route: '/energy-router' },
  { label: 'About us', route: '/about' },
  { label: 'FAQ', route: '/faq' },
  { label: 'Contact', route: '/contacts' },
  { label: 'Estate check', route: '/estate-check' },
  { label: 'Express interest', route: '/express-interest' },
  { label: 'Privacy', route: '/privacy' },
] as const;

export function SiteFooter() {
  const theme = useTheme();
  const year = new Date().getFullYear();

  return (
    <View style={[styles.footer, { backgroundColor: theme.ink }]}>
      <View style={[styles.newsletterSection, { borderBottomColor: theme.inkBorder }]}>
        <NewsletterSignup />
      </View>

      <View style={styles.brandSection}>
        <ArenaLogo tone="light" />
        <ThemedText type="small" style={{ color: theme.inkMuted }}>
          Energy-as-a-Service for urban gated communities: dedicated home batteries, shared
          underground HVDC backup, selective solar, and fixed lease-to-own equipment agreements
          alongside KPLC.
        </ThemedText>
      </View>

      <View style={styles.columns}>
        <View style={styles.col}>
          <ThemedText style={[styles.colHeading, { color: theme.primary }]}>EXPLORE</ThemedText>
          <View style={styles.linksGrid}>
            {EXPLORE_LINKS.map((item) => (
              <Pressable
                key={item.route}
                onPress={() => router.push(item.route)}
                style={styles.linkBtn}>
                <ThemedText type="small" style={{ color: theme.inkForeground }}>
                  {item.label}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.col}>
          <ThemedText style={[styles.colHeading, { color: theme.primary }]}>REACH US</ThemedText>
          <Pressable onPress={() => Linking.openURL(`mailto:${CONTACT.email}`)}>
            <ThemedText type="small" style={{ color: theme.inkForeground }}>
              {CONTACT.email}
            </ThemedText>
          </Pressable>
          <Pressable onPress={() => Linking.openURL(`tel:${CONTACT.phone.replace(/\s+/g, '')}`)}>
            <ThemedText type="small" style={{ color: theme.inkForeground }}>
              {CONTACT.phone}
            </ThemedText>
          </Pressable>
          <ThemedText type="small" style={{ color: theme.inkMuted }}>
            {`${CONTACT.person} · ${CONTACT.location}`}
          </ThemedText>
          <View style={styles.socialsRow}>
            {SOCIALS.map((social) => {
              const enabled = Boolean(social.href);
              return (
                <Pressable
                  key={social.name}
                  disabled={!enabled}
                  onPress={() => enabled && Linking.openURL(social.href)}
                  style={[
                    styles.socialChip,
                    {
                      borderColor: enabled ? theme.primary : theme.inkBorder,
                      opacity: enabled ? 1 : 0.4,
                    },
                  ]}>
                  <ThemedText
                    style={[
                      styles.socialText,
                      { color: enabled ? theme.primary : theme.inkMuted },
                    ]}>
                    {social.name}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      <View style={[styles.bottomBar, { borderTopColor: theme.inkBorder }]}>
        <ThemedText style={[styles.copyright, { color: theme.inkMuted }]}>
          {`© ${year} Africa Renewables Advancement Ltd`}
        </ThemedText>
        <Pressable onPress={() => Linking.openURL(NEWSLETTER_REMOVAL_URL)}>
          <ThemedText style={[styles.removalLink, { color: theme.inkMuted }]}>
            Request newsletter removal
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 32,
    gap: 24,
  },
  newsletterSection: {
    paddingBottom: 24,
    borderBottomWidth: 1,
  },
  brandSection: {
    gap: 12,
  },
  columns: {
    gap: 24,
  },
  col: {
    gap: 10,
  },
  colHeading: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.8,
  },
  linksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  linkBtn: {
    width: '46%',
    paddingVertical: 4,
  },
  socialsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  socialChip: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  socialText: {
    fontFamily: Fonts.monoSemi,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  bottomBar: {
    borderTopWidth: 1,
    paddingTop: 16,
    gap: 6,
  },
  copyright: {
    fontFamily: Fonts.mono,
    fontSize: 11,
  },
  removalLink: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    textDecorationLine: 'underline',
  },
});
