import { Image } from 'expo-image';
import Head from 'expo-router/head';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/screen-shell';
import { BackupOverview } from '@/components/site/backup-overview';
import { CtaBand } from '@/components/site/cta-band';
import { PageHero } from '@/components/site/page-hero';
import { ResidentBenefits } from '@/components/site/resident-benefits';
import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ROUTER_FEATURES } from '@/lib/site-content';

const arenaRouterImg = require('@/assets/images/arena-router.jpg');

export default function EnergyRouterScreen() {
  const theme = useTheme();

  return (
    <ScreenShell>
      <Head>
        <title>The Energy Router — ARENA</title>
        <meta
          name="description"
          content="The ARENA Energy Router coordinates automatic 3-tier backup failover, neighbour-to-neighbour sharing, Vacation Mode, and system monitoring."
        />
      </Head>

      <PageHero
        eyebrow="Our product"
        title="The energy router"
        intro="Installed in every participating home alongside your lithium battery and hybrid inverter — coordinating automatic backup priority and shared estate capacity."
      />

      {/* Product Visual + 6 Features */}
      <View style={[styles.section, { backgroundColor: theme.background }]}>
        <View
          style={[
            styles.imageFrame,
            {
              borderColor: theme.ink,
              backgroundColor: theme.card,
              shadowColor: theme.ink,
            },
          ]}>
          <Image
            source={arenaRouterImg}
            style={styles.productImage}
            contentFit="cover"
            transition={250}
          />
          <View style={[styles.badge, { backgroundColor: theme.primary, borderTopColor: theme.ink }]}>
            <ThemedText style={[styles.badgeText, { color: theme.primaryForeground }]}>
              ONE PER PARTICIPATING HOME
            </ThemedText>
          </View>
        </View>

        <View style={styles.featuresGrid}>
          {ROUTER_FEATURES.map((feat, idx) => (
            <View
              key={feat.title}
              style={[
                styles.featureCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}>
              <ThemedText style={[styles.featureIdx, { color: theme.accent }]}>
                {`0${idx + 1}`}
              </ThemedText>
              <ThemedText type="displaySm" style={{ color: theme.text }}>
                {feat.title}
              </ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {feat.text}
              </ThemedText>
            </View>
          ))}
        </View>
      </View>

      {/* Lime Banner */}
      <View style={[styles.limeBanner, { backgroundColor: theme.primary, borderTopColor: theme.ink, borderBottomColor: theme.ink }]}>
        <ThemedText type="display" style={{ color: theme.primaryForeground }}>
          The router coordinates sharing. ARENA builds and maintains the system. You lease to own.
        </ThemedText>
      </View>

      <BackupOverview />
      <ResidentBenefits />
      <CtaBand />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    gap: 24,
  },
  imageFrame: {
    borderWidth: 1,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  productImage: {
    width: '100%',
    aspectRatio: 1,
  },
  badge: {
    borderTopWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  badgeText: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  featuresGrid: {
    gap: 10,
  },
  featureCard: {
    borderWidth: 1,
    padding: 18,
    gap: 6,
  },
  featureIdx: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.4,
  },
  limeBanner: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
});
