import Head from 'expo-router/head';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/screen-shell';
import { ResidentInterestForm } from '@/components/site/forms';
import { PageHero } from '@/components/site/page-hero';
import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function ExpressInterestScreen() {
  const theme = useTheme();

  return (
    <ScreenShell>
      <Head>
        <title>Resident interest — ARENA</title>
        <meta
          name="description"
          content="Express interest as a gated community resident to bring ARENA's shared backup network to your estate."
        />
      </Head>

      <PageHero
        eyebrow="Resident interest"
        title="Keep your home running with ARENA."
        intro="Live in a gated community? Register your interest and we will reach out with information to share with your neighbours and management committee."
      />

      <View style={[styles.section, { backgroundColor: theme.background }]}>
        <View style={styles.introCol}>
          <ThemedText type="eyebrow">Made for your community</ThemedText>
          <ThemedText type="display" style={{ color: theme.text }}>
            Your home. A shared backup network.
          </ThemedText>

          <View style={[styles.pointBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <ThemedText style={[styles.tag, { color: theme.accent }]}>DEDICATED HARDWARE</ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Lithium battery, hybrid inverter and Energy Router installed in every participating
              home, connected to a shared underground HVDC backup link.
            </ThemedText>
          </View>

          <View style={[styles.pointBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <ThemedText style={[styles.tag, { color: theme.accent }]}>KES 0 UPFRONT</ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              Fixed monthly equipment lease (~29% below baseline KPLC) with automatic solar host
              and Vacation Mode lease credits, and ownership in up to 9 years.
            </ThemedText>
          </View>
        </View>

        <View style={styles.formHeader}>
          <ThemedText type="display" style={{ color: theme.text }}>
            Express your interest
          </ThemedText>
        </View>
        <ResidentInterestForm />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    gap: 18,
  },
  introCol: {
    gap: 12,
  },
  pointBox: {
    borderWidth: 1,
    padding: 16,
    gap: 6,
  },
  tag: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.4,
  },
  formHeader: {
    marginTop: 6,
  },
});
