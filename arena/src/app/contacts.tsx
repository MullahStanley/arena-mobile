import { router } from 'expo-router';
import Head from 'expo-router/head';
import React from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/screen-shell';
import { EstateEnquiryForm } from '@/components/site/forms';
import { PageHero } from '@/components/site/page-hero';
import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { CONTACT, WHATSAPP_URL } from '@/lib/site-content';

export default function ContactsScreen() {
  const theme = useTheme();

  return (
    <ScreenShell>
      <Head>
        <title>Contact — ARENA</title>
        <meta
          name="description"
          content="Book a site visit or contact ARENA about a shared backup network for your gated community in Kenya."
        />
      </Head>

      <PageHero
        eyebrow="Contact"
        title="Let's power your estate"
        intro="Book a site visit for your gated community, or reach out to discuss how ARENA's shared backup system fits your residents and management committee."
      />

      {/* Form Section */}
      <View style={[styles.section, { backgroundColor: theme.background }]}>
        <View style={styles.introCol}>
          <ThemedText type="display" style={{ color: theme.text }}>
            Request a site visit
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Share your estate name, location and approximate number of homes. Wilson or a team
            member will follow up to schedule a survey.
          </ThemedText>
          <View style={styles.actionsRow}>
            <ArenaButton
              label="Chat on WhatsApp"
              variant="lime"
              size="md"
              onPress={() => Linking.openURL(WHATSAPP_URL)}
            />
            <ArenaButton
              label="Check estate suitability"
              variant="frame"
              size="md"
              onPress={() => router.push('/estate-check')}
            />
          </View>
        </View>

        <EstateEnquiryForm requestType="site_visit" />
      </View>

      {/* 3 Contact Cards */}
      <View style={[styles.cardsSection, { backgroundColor: theme.secondary, borderTopColor: theme.border }]}>
        <Pressable
          onPress={() => Linking.openURL(`mailto:${CONTACT.email}`)}
          style={[styles.contactCard, { backgroundColor: theme.card, borderColor: theme.borderStrong }]}>
          <ThemedText style={[styles.cardTag, { color: theme.accent }]}>EMAIL US</ThemedText>
          <ThemedText type="displaySm" style={{ color: theme.text }} selectable>
            {CONTACT.email}
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={() => Linking.openURL(`tel:${CONTACT.phone.replace(/\s+/g, '')}`)}
          style={[styles.contactCard, { backgroundColor: theme.card, borderColor: theme.borderStrong }]}>
          <ThemedText style={[styles.cardTag, { color: theme.accent }]}>CALL US</ThemedText>
          <ThemedText type="displaySm" style={{ color: theme.text }} selectable>
            {CONTACT.phone}
          </ThemedText>
        </Pressable>

        <View style={[styles.contactCard, { backgroundColor: theme.ink, borderColor: theme.ink }]}>
          <ThemedText style={[styles.cardTag, { color: theme.primary }]}>BASED IN</ThemedText>
          <ThemedText type="displaySm" style={{ color: theme.inkForeground }}>
            {CONTACT.location}
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.inkMuted }}>
            {`Ask for ${CONTACT.person}`}
          </ThemedText>
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    gap: 20,
  },
  introCol: {
    gap: 10,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  cardsSection: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    borderTopWidth: 1,
    gap: 12,
  },
  contactCard: {
    borderWidth: 1,
    padding: 18,
    gap: 6,
  },
  cardTag: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.5,
  },
});
