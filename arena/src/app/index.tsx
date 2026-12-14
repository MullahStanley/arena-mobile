import { Image } from 'expo-image';
import { router } from 'expo-router';
import Head from 'expo-router/head';
import React, { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { ScreenShell } from '@/components/screen-shell';
import { BackupOverview } from '@/components/site/backup-overview';
import { CtaBand } from '@/components/site/cta-band';
import { MeshDiagram } from '@/components/site/mesh-diagram';
import { ResidentBenefits } from '@/components/site/resident-benefits';
import { SavingsCalculator } from '@/components/site/savings-calculator';
import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { FAQS, HOME_BENEFITS, HOME_PILLARS, HOME_STATS } from '@/lib/site-content';

const gatedEstateImg = require('@/assets/images/gated-estate.jpg');
const rooftopInstallImg = require('@/assets/images/rooftop-install.jpg');

export default function HomeScreen() {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();

  const heroOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const heroY = useSharedValue(reducedMotion ? 0 : 18);

  useEffect(() => {
    if (reducedMotion) return;
    heroOpacity.value = withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) });
    heroY.value = withTiming(0, { duration: 700, easing: Easing.out(Easing.cubic) });
  }, [heroOpacity, heroY, reducedMotion]);

  const heroTitleAnim = useAnimatedStyle(() => ({
    opacity: heroOpacity.value,
    transform: [{ translateY: heroY.value }],
  }));

  const featuredFaqs = FAQS.filter((f) => f.featured);

  return (
    <ScreenShell>
      <Head>
        <title>ARENA — Shared Backup &amp; Equipment Leasing</title>
        <meta
          name="description"
          content="Dedicated home batteries, shared backup and KPLC standby bypass, with fixed lease-to-own equipment payments and resident lease credits."
        />
      </Head>

      {/* Hero Section */}
      <View style={[styles.heroSection, { backgroundColor: theme.background }]}>
        <View style={styles.eyebrowRow}>
          <View style={[styles.eyebrowRule, { backgroundColor: theme.accent }]} />
          <ThemedText type="eyebrow">ARENA · Energy-as-a-Service</ThemedText>
        </View>

        <Animated.View style={heroTitleAnim}>
          <ThemedText type="displayXl" style={{ color: theme.text }}>
            ARENA backup. Lease to own.
          </ThemedText>
        </Animated.View>

        <View style={[styles.introWrap, { borderLeftColor: theme.primary }]}>
          <ThemedText style={{ color: theme.textSecondary }}>
            Maintained shared backup networks for urban gated communities. Every participating home
            gets a lithium battery, hybrid inverter and Energy Router alongside KPLC — KES 0
            upfront, fixed monthly lease, and ownership in up to 9 years.
          </ThemedText>
        </View>

        <View style={styles.heroActions}>
          <ArenaButton
            label="Book a site visit"
            variant="lime"
            size="xl"
            onPress={() => router.push('/contacts')}
          />
          <ArenaButton
            label="How it works"
            variant="frame"
            size="xl"
            onPress={() => router.push('/how-it-works')}
          />
        </View>

        {/* Hero Visual + Floating Brutalist Badge */}
        <View style={styles.heroImageWrap}>
          <Image
            source={gatedEstateImg}
            style={styles.heroImage}
            contentFit="cover"
            transition={250}
          />
          <View style={[styles.heroCaptionBar, { backgroundColor: 'rgba(9, 22, 16, 0.84)' }]}>
            <ThemedText style={[styles.captionLabel, { color: theme.inkForeground }]}>
              SHARED BACKUP NETWORK
            </ThemedText>
          </View>
          <View
            style={[
              styles.floatingBadge,
              {
                backgroundColor: theme.primary,
                borderColor: theme.ink,
                shadowColor: theme.ink,
              },
            ]}>
            <ThemedText style={[styles.floatingBadgeVal, { color: theme.primaryForeground }]}>
              ~−29%
            </ThemedText>
            <ThemedText style={[styles.floatingBadgeSub, { color: theme.primaryForeground }]}>
              LEASE VS BASELINE KPLC
            </ThemedText>
          </View>
        </View>

        {/* 3 Pillar Cards */}
        <View style={styles.pillarsCol}>
          {HOME_PILLARS.map((pillar, idx) => (
            <Pressable
              key={pillar.title}
              onPress={() => router.push(pillar.route)}
              style={({ pressed }) => [
                styles.pillarCard,
                {
                  backgroundColor: pressed ? theme.ink : theme.primary,
                  borderColor: theme.ink,
                },
              ]}>
              {({ pressed }) => (
                <>
                  <View style={styles.pillarTop}>
                    <ThemedText
                      style={[
                        styles.pillarNum,
                        { color: pressed ? theme.primary : theme.primaryForeground },
                      ]}>
                      {`0${idx + 1}`}
                    </ThemedText>
                    <ThemedText
                      style={[
                        styles.pillarNum,
                        { color: pressed ? theme.primary : theme.primaryForeground },
                      ]}>
                      →
                    </ThemedText>
                  </View>
                  <ThemedText
                    type="displaySm"
                    style={{ color: pressed ? theme.inkForeground : theme.primaryForeground }}>
                    {pillar.title}
                  </ThemedText>
                  <ThemedText
                    type="small"
                    style={{
                      color: pressed ? theme.inkMuted : theme.primaryForeground,
                      opacity: pressed ? 1 : 0.85,
                    }}>
                    {pillar.text}
                  </ThemedText>
                </>
              )}
            </Pressable>
          ))}
        </View>
      </View>

      {/* Stats Strip */}
      <View
        style={[
          styles.statsStrip,
          { borderTopColor: theme.border, borderBottomColor: theme.border, backgroundColor: theme.card },
        ]}>
        {HOME_STATS.map((stat, idx) => (
          <View
            key={stat.label}
            style={[
              styles.statCell,
              idx > 0 && { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <ThemedText type="display" style={{ color: theme.text }}>
              {stat.value}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {stat.label}
            </ThemedText>
          </View>
        ))}
      </View>

      {/* Mesh Explainer */}
      <View style={[styles.meshSection, { backgroundColor: theme.ink }]}>
        <View style={styles.meshHeader}>
          <ThemedText type="eyebrow" style={{ color: theme.primary }}>
            The solar mesh network
          </ThemedText>
          <ThemedText type="display" style={{ color: theme.inkForeground }}>
            Backup shared by neighbours
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.inkMuted }}>
            Only viable rooftops and carports host panels. Every participating home gets its own
            battery, inverter and Energy Router linked via an underground HVDC loop.
          </ThemedText>
          <ArenaButton
            label="Step by step"
            variant="frame-light"
            size="md"
            onPress={() => router.push('/how-it-works')}
          />
        </View>
        <MeshDiagram />
      </View>

      {/* Backup Overview */}
      <BackupOverview />

      {/* Resident Lease Benefits */}
      <ResidentBenefits />

      {/* Benefits 6-card Grid */}
      <View style={[styles.benefitsSection, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
        <View style={styles.sectionHeader}>
          <ThemedText type="eyebrow">Why ARENA</ThemedText>
          <ThemedText type="display" style={{ color: theme.text }}>
            A smarter way to back up gated communities
          </ThemedText>
        </View>

        <View style={styles.benefitsList}>
          {HOME_BENEFITS.map((item, idx) => (
            <View
              key={item.title}
              style={[
                styles.benefitCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}>
              <ThemedText style={[styles.benefitIdx, { color: theme.accent }]}>
                {`0${idx + 1}`}
              </ThemedText>
              <ThemedText type="displaySm" style={{ color: theme.text }}>
                {item.title}
              </ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {item.text}
              </ThemedText>
            </View>
          ))}
        </View>
      </View>

      {/* Savings Calculator Section */}
      <View style={[styles.calcSection, { backgroundColor: theme.secondary, borderTopColor: theme.border }]}>
        <View style={styles.calcIntro}>
          <Image
            source={rooftopInstallImg}
            style={[styles.rooftopImg, { borderColor: theme.ink }]}
            contentFit="cover"
            transition={250}
          />
          <ThemedText type="displaySm" style={{ color: theme.text }}>
            “Your system. Your path to ownership. A community sharing the sun.”
          </ThemedText>
          <ThemedText type="eyebrow">Run your numbers</ThemedText>
        </View>
        <SavingsCalculator />
      </View>

      {/* FAQ Preview */}
      <View style={[styles.faqSection, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
        <View style={styles.faqHeaderRow}>
          <View style={styles.faqHeaderText}>
            <ThemedText type="eyebrow">FAQ</ThemedText>
            <ThemedText type="display" style={{ color: theme.text }}>
              Questions, answered
            </ThemedText>
          </View>
          <ArenaButton
            label="All questions"
            variant="frame"
            size="md"
            onPress={() => router.push('/faq')}
          />
        </View>
        <FaqAccordion items={featuredFaqs} />
      </View>

      {/* CTA Band */}
      <CtaBand />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 28,
    gap: 16,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  eyebrowRule: {
    height: 1,
    width: 36,
  },
  introWrap: {
    borderLeftWidth: 2,
    paddingLeft: 16,
  },
  heroActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  heroImageWrap: {
    position: 'relative',
    marginTop: 4,
    marginBottom: 18,
  },
  heroImage: {
    width: '100%',
    aspectRatio: 16 / 10,
  },
  heroCaptionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  captionLabel: {
    fontFamily: Fonts.monoSemi,
    fontSize: 10,
    letterSpacing: 1.5,
  },
  floatingBadge: {
    position: 'absolute',
    right: 12,
    bottom: -18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  floatingBadgeVal: {
    fontFamily: Fonts.displayExtra,
    fontSize: 28,
    lineHeight: 28,
  },
  floatingBadgeSub: {
    fontFamily: Fonts.monoSemi,
    fontSize: 9,
    letterSpacing: 1.2,
  },
  pillarsCol: {
    gap: 10,
    marginTop: 6,
  },
  pillarCard: {
    borderWidth: 1,
    padding: 18,
    gap: 6,
  },
  pillarTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  pillarNum: {
    fontFamily: Fonts.monoSemi,
    fontSize: 12,
    letterSpacing: 1.2,
  },
  statsStrip: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  statCell: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 4,
  },
  meshSection: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    gap: 20,
  },
  meshHeader: {
    gap: 10,
  },
  benefitsSection: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    borderTopWidth: 1,
    gap: 18,
  },
  sectionHeader: {
    gap: 8,
  },
  benefitsList: {
    gap: 10,
  },
  benefitCard: {
    borderWidth: 1,
    padding: 18,
    gap: 6,
  },
  benefitIdx: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.4,
  },
  calcSection: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    borderTopWidth: 1,
    gap: 20,
  },
  calcIntro: {
    gap: 12,
  },
  rooftopImg: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderWidth: 1,
  },
  faqSection: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    borderTopWidth: 1,
    gap: 18,
  },
  faqHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
    gap: 12,
  },
  faqHeaderText: {
    gap: 6,
  },
});
