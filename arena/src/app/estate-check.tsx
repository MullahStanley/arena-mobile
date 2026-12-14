import { router } from 'expo-router';
import Head from 'expo-router/head';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/screen-shell';
import { EstateEnquiryForm } from '@/components/site/forms';
import { PageHero } from '@/components/site/page-hero';
import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const ASSESS_POINTS = [
  {
    title: 'Home backup',
    text: 'Critical-load circuits (lighting, Wi-Fi, fridge, TV, security, home office) and existing KPLC meter connections.',
  },
  {
    title: 'Selective solar',
    text: 'Viable rooftops and carports across the estate that can host panels for shared charging.',
  },
  {
    title: 'Shared connections',
    text: 'Practical routes for the shared underground HVDC backup link between participating homes.',
  },
];

export default function EstateCheckScreen() {
  const theme = useTheme();

  return (
    <ScreenShell>
      <Head>
        <title>Estate assessment — ARENA</title>
        <meta
          name="description"
          content="Check if your gated community is ready for ARENA's shared backup network and fixed lease-to-own equipment plan."
        />
      </Head>

      <PageHero
        eyebrow="Estate assessment"
        title="Shared backup. Is your estate ready?"
        intro="Tell us about your community's homes, rooftops, carports and backup priorities so our engineering team can prepare an estate suitability assessment."
      />

      <View style={[styles.section, { backgroundColor: theme.background }]}>
        <View style={styles.assessBlock}>
          <ThemedText type="eyebrow">What we assess</ThemedText>
          <ThemedText type="display" style={{ color: theme.text }}>
            The right fit for your community
          </ThemedText>

          <View style={styles.pointsList}>
            {ASSESS_POINTS.map((pt, idx) => (
              <View
                key={pt.title}
                style={[styles.pointCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <ThemedText style={[styles.pointIdx, { color: theme.accent }]}>
                  {`0${idx + 1}`}
                </ThemedText>
                <ThemedText type="displaySm" style={{ color: theme.text }}>
                  {pt.title}
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  {pt.text}
                </ThemedText>
              </View>
            ))}
          </View>

          <ThemedText style={[styles.disclaimer, { color: theme.textSecondary }]}>
            All system specifications, timelines and lease terms are confirmed following an on-site
            survey and estate agreement.
          </ThemedText>

          <ArenaButton
            label="Prefer to talk first?"
            variant="frame"
            size="md"
            onPress={() => router.push('/contacts')}
          />
        </View>

        <View style={styles.formHeader}>
          <ThemedText type="display" style={{ color: theme.text }}>
            Request an assessment
          </ThemedText>
        </View>
        <EstateEnquiryForm requestType="suitability" />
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
  assessBlock: {
    gap: 12,
  },
  pointsList: {
    gap: 10,
  },
  pointCard: {
    borderWidth: 1,
    padding: 16,
    gap: 4,
  },
  pointIdx: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.4,
  },
  disclaimer: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    lineHeight: 18,
  },
  formHeader: {
    marginTop: 8,
  },
});
