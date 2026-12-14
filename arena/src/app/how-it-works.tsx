import Head from 'expo-router/head';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/screen-shell';
import { BackupOverview } from '@/components/site/backup-overview';
import { CtaBand } from '@/components/site/cta-band';
import { MeshDiagram } from '@/components/site/mesh-diagram';
import { PageHero } from '@/components/site/page-hero';
import { ResidentBenefits } from '@/components/site/resident-benefits';
import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { HOW_IT_WORKS_STEPS } from '@/lib/site-content';

const LEASE_CARDS = [
  { value: 'KES 0', label: 'Upfront', desc: 'ARENA builds and installs the system with zero upfront hardware cost.' },
  { value: '~−29%', label: 'Monthly system lease', desc: 'Indicative fixed equipment lease below baseline KPLC before credits.' },
  { value: '≤ 9 yrs', label: "Then it's yours", desc: 'Ownership of your on-site battery, inverter and Energy Router transfers to you.' },
];

export default function HowItWorksScreen() {
  const theme = useTheme();

  return (
    <ScreenShell>
      <Head>
        <title>How it works — ARENA</title>
        <meta
          name="description"
          content="A shared backup network alongside KPLC: dedicated home hardware, selective solar, underground HVDC link, and lease-to-own ownership."
        />
      </Head>

      <PageHero
        eyebrow="How it works"
        title="A shared backup network, alongside KPLC"
        intro="Every participating home gets dedicated backup hardware wired to a critical-load circuit, connected by an underground HVDC link so neighbours can share surplus capacity."
      />

      {/* 4 Steps */}
      <View style={[styles.section, { backgroundColor: theme.background }]}>
        {HOW_IT_WORKS_STEPS.map((step) => (
          <View
            key={step.num}
            style={[styles.stepCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={[styles.stepBadge, { backgroundColor: theme.primary, borderColor: theme.ink }]}>
              <ThemedText style={[styles.stepNum, { color: theme.ink }]}>{step.num}</ThemedText>
            </View>
            <View style={styles.stepBody}>
              <ThemedText type="displaySm" style={{ color: theme.text }}>
                {step.title}
              </ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {step.text}
              </ThemedText>
            </View>
          </View>
        ))}
      </View>

      <BackupOverview />

      {/* Energy Coordination */}
      <View style={[styles.darkSection, { backgroundColor: theme.ink }]}>
        <View style={styles.darkHeader}>
          <ThemedText type="eyebrow" style={{ color: theme.primary }}>
            Energy coordination
          </ThemedText>
          <ThemedText type="display" style={{ color: theme.inkForeground }}>
            Share when you have more. Receive when you need more.
          </ThemedText>
        </View>

        <MeshDiagram />

        <View style={styles.coordCards}>
          <View style={[styles.coordCard, { backgroundColor: theme.inkSoft, borderColor: theme.inkBorder }]}>
            <ThemedText style={[styles.coordTag, { color: theme.primary }]}>
              ↑ SHARING SURPLUS
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.inkForeground }}>
              Homes with viable solar or Vacation Mode active feed surplus DC capacity into the
              shared underground link to support neighbouring homes.
            </ThemedText>
          </View>

          <View style={[styles.coordCard, { backgroundColor: theme.inkSoft, borderColor: theme.inkBorder }]}>
            <ThemedText style={[styles.coordTag, { color: theme.inkMuted }]}>
              ↓ RECEIVING SHARED ENERGY
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.inkForeground }}>
              Homes drawing higher critical loads pull from the shared neighbourhood link before
              ever needing KPLC standby bypass.
            </ThemedText>
          </View>
        </View>
      </View>

      {/* Lease-to-own model */}
      <View style={[styles.section, { backgroundColor: theme.background, borderTopWidth: 1, borderTopColor: theme.border }]}>
        <View style={styles.header}>
          <ThemedText type="eyebrow">Lease-to-own model</ThemedText>
          <ThemedText type="display" style={{ color: theme.text }}>
            Zero upfront. Lease the system. Own it.
          </ThemedText>
        </View>

        <View style={styles.leaseCards}>
          {LEASE_CARDS.map((card) => (
            <View
              key={card.label}
              style={[
                styles.leaseCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.ink,
                  shadowColor: theme.ink,
                },
              ]}>
              <ThemedText type="display" style={{ color: theme.accent }}>
                {card.value}
              </ThemedText>
              <ThemedText type="displaySm" style={{ color: theme.text }}>
                {card.label}
              </ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {card.desc}
              </ThemedText>
            </View>
          ))}
        </View>
      </View>

      <ResidentBenefits />
      <CtaBand />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    gap: 14,
  },
  header: {
    gap: 8,
  },
  stepCard: {
    borderWidth: 1,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  stepBadge: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  stepNum: {
    fontFamily: Fonts.displayExtra,
    fontSize: 22,
    lineHeight: 24,
  },
  stepBody: {
    flex: 1,
    gap: 6,
  },
  darkSection: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    gap: 20,
  },
  darkHeader: {
    gap: 8,
  },
  coordCards: {
    gap: 12,
  },
  coordCard: {
    borderWidth: 1,
    padding: 18,
    gap: 6,
  },
  coordTag: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  leaseCards: {
    gap: 16,
  },
  leaseCard: {
    borderWidth: 1,
    padding: 18,
    gap: 6,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
});
