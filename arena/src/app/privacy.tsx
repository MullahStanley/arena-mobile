import Head from 'expo-router/head';
import React from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/screen-shell';
import { PageHero } from '@/components/site/page-hero';
import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { CONTACT, NEWSLETTER_REMOVAL_URL } from '@/lib/site-content';

const PRIVACY_SECTIONS = [
  {
    title: 'What we collect',
    body: 'When you submit a site visit request, estate suitability assessment, resident interest form, or newsletter subscription, we collect the contact and estate details you provide (such as your name, phone number, email address, estate name, location, and backup preferences).',
  },
  {
    title: 'How we use your information',
    body: 'We use your details solely to respond to your enquiry, assess estate suitability for an ARENA shared backup network, coordinate site visits, or send occasional ARENA updates if you opted into the newsletter.',
  },
  {
    title: 'Storage and service providers',
    body: 'Form submissions are stored securely using our backend database provider. We do not sell or rent your personal details to third parties.',
  },
  {
    title: 'Keeping and removing information',
    body: 'We keep enquiry and newsletter records only as long as needed to support your estate discussions or until you ask us to remove them.',
  },
  {
    title: 'WhatsApp and external links',
    body: 'Choosing to chat on WhatsApp or visit external social links opens third-party services governed by their own privacy policies.',
  },
  {
    title: 'Contact ARENA about privacy',
    body: `For any privacy or data-removal request, email ${CONTACT.email} or call ${CONTACT.phone}.`,
  },
];

export default function PrivacyScreen() {
  const theme = useTheme();

  return (
    <ScreenShell>
      <Head>
        <title>Privacy — ARENA</title>
        <meta name="description" content="ARENA privacy notice and data handling practices." />
      </Head>

      <PageHero
        eyebrow="Privacy"
        title="Your details. Handled with care."
        intro="Last updated: 3 December 2026 · Africa Renewables Advancement Ltd"
      />

      <View style={[styles.section, { backgroundColor: theme.background }]}>
        {PRIVACY_SECTIONS.map((sec, idx) => (
          <View
            key={sec.title}
            style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <ThemedText style={[styles.idx, { color: theme.accent }]}>{`0${idx + 1}`}</ThemedText>
            <ThemedText type="displaySm" style={{ color: theme.text }}>
              {sec.title}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {sec.body}
            </ThemedText>
          </View>
        ))}

        <View style={[styles.removalBox, { backgroundColor: theme.secondary, borderColor: theme.ink }]}>
          <ThemedText type="displaySm" style={{ color: theme.text }}>
            Stop newsletter emails
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            You can request removal from our newsletter list at any time.
          </ThemedText>
          <ArenaButton
            label="Request newsletter removal"
            variant="ink"
            size="md"
            onPress={() => Linking.openURL(NEWSLETTER_REMOVAL_URL)}
          />
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    gap: 12,
  },
  card: {
    borderWidth: 1,
    padding: 18,
    gap: 6,
  },
  idx: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.4,
  },
  removalBox: {
    borderWidth: 1,
    padding: 20,
    gap: 10,
    marginTop: 8,
  },
});
