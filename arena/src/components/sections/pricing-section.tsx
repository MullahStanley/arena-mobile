import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { ThemedText } from '@/components/themed-text';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { Spacing } from '@/constants/theme';
import {
  ARENA_GH2,
  ENERGY_PROFILES,
  PRICING_FAQS,
  PRICING_TIERS,
  type PricingTier,
} from '@/data/arena-content';
import { useTheme } from '@/hooks/use-theme';

interface PricingSectionProps {
  mode?: 'preview' | 'full';
}

const PRIVILEGE_COLUMNS: {
  key: keyof PricingTier['privileges'];
  label: string;
}[] = [
  { key: 'buyUnits', label: 'Buy Units' },
  { key: 'sellPower', label: 'Sell Power' },
  { key: 'solarInstall', label: 'Panel Install' },
  { key: 'maintenance', label: 'Maintenance' },
];

/**
 * Shared Pricing section rendering Basic, Seller, Premium, and Platinum tiers
 * with billing cycle toggle, estimator, comparison matrix, and FAQ accordion.
 */
export function PricingSection({ mode = 'full' }: PricingSectionProps) {
  const theme = useTheme();
  const isPreview = mode === 'preview';
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedProfileId, setSelectedProfileId] = useState(ENERGY_PROFILES[1].id);

  const selectedProfile =
    ENERGY_PROFILES.find((p) => p.id === selectedProfileId) ?? ENERGY_PROFILES[0];
  const basicMonthlyCost = Math.round(selectedProfile.kwhPerMonth * (isAnnual ? 0.1 : 0.12));
  const sellerMonthlyEarnings = Math.round(
    selectedProfile.kwhPerMonth * selectedProfile.exportShare * 0.09
  );

  const handleSelectTier = (tier: PricingTier) => {
    router.push({ pathname: '/contacts', params: { plan: tier.id } });
  };

  return (
    <View style={styles.section}>
      <SectionHeader
        eyebrow="Arena Plans & Privileges"
        title={`Flexible green energy plans for every ${ARENA_GH2} member`}
        subtitle="Whether you want to buy clean electricity units, sell power from existing panels, get solar panels installed, or enjoy full installation and maintenance."
        actionLabel={isPreview ? 'Pricing Page' : undefined}
        actionHref={isPreview ? '/pricing' : undefined}
      />

      {/* Billing Cycle Segmented Toggle */}
      <View style={styles.toggleRow}>
        <View
          style={[
            styles.toggleTrack,
            { backgroundColor: theme.backgroundElement, borderColor: theme.border },
          ]}>
          <Pressable
            onPress={() => setIsAnnual(false)}
            style={[
              styles.toggleOption,
              !isAnnual && { backgroundColor: theme.surface, borderColor: theme.border, borderWidth: 1 },
            ]}>
            <ThemedText
              type="smallBold"
              style={{ color: !isAnnual ? theme.text : theme.textSecondary }}>
              Monthly
            </ThemedText>
          </Pressable>

          <Pressable
            onPress={() => setIsAnnual(true)}
            style={[
              styles.toggleOption,
              styles.toggleAnnualOption,
              isAnnual && { backgroundColor: theme.surface, borderColor: theme.border, borderWidth: 1 },
            ]}>
            <ThemedText
              type="smallBold"
              style={{ color: isAnnual ? theme.text : theme.textSecondary }}>
              Annual
            </ThemedText>
            <View style={[styles.saveBadge, { backgroundColor: theme.surfaceAlt }]}>
              <ThemedText style={[styles.saveBadgeText, { color: theme.badgeText }]}>
                Save 15%
              </ThemedText>
            </View>
          </Pressable>
        </View>
      </View>

      {/* 4 Pricing Tier Cards */}
      <View style={styles.cardsGrid}>
        {PRICING_TIERS.map((tier) => {
          const isFeatured = Boolean(tier.featured);

          return (
            <View
              key={tier.id}
              style={[
                styles.tierCard,
                {
                  backgroundColor: isFeatured ? theme.backgroundDeep : theme.surface,
                  borderColor: isFeatured ? theme.primaryLight : theme.border,
                },
              ]}>
              <View style={styles.tierTop}>
                <View style={styles.tierTitleRow}>
                  <View
                    style={[
                      styles.tierIconBox,
                      {
                        backgroundColor: isFeatured ? theme.glassOnGreen : theme.surfaceAlt,
                      },
                    ]}>
                    <SymbolView
                      name={{ ios: tier.iosIcon, android: tier.androidIcon, web: tier.androidIcon }}
                      size={18}
                      tintColor={isFeatured ? theme.textOnGreen : theme.primary}
                    />
                  </View>
                  <ThemedText
                    style={[
                      styles.tierName,
                      { color: isFeatured ? theme.textOnGreen : theme.text },
                    ]}>
                    {tier.name}
                  </ThemedText>
                </View>

                {tier.badge ? (
                  <View
                    style={[
                      styles.tierBadge,
                      {
                        backgroundColor: isFeatured ? theme.primaryLight : theme.surfaceAlt,
                      },
                    ]}>
                    <ThemedText
                      style={[
                        styles.tierBadgeText,
                        { color: isFeatured ? theme.deepInkOnMint : theme.badgeText },
                      ]}>
                      {tier.badge}
                    </ThemedText>
                  </View>
                ) : null}
              </View>

              <View style={styles.priceRow}>
                <ThemedText
                  style={[
                    styles.priceLabel,
                    { color: isFeatured ? theme.textOnGreen : theme.primary },
                  ]}>
                  {isAnnual ? tier.annualPrice : tier.monthlyPrice}
                </ThemedText>
                <ThemedText
                  style={[
                    styles.billingCycle,
                    { color: isFeatured ? theme.textOnGreenMuted : theme.textSecondary },
                  ]}>
                  · {isAnnual ? tier.annualBillingCycle : tier.billingCycle}
                </ThemedText>
              </View>

              <ThemedText
                style={[
                  styles.tierSummary,
                  { color: isFeatured ? theme.textOnGreenMuted : theme.textSecondary },
                ]}>
                {tier.summary}
              </ThemedText>

              {/* Privilege Pills */}
              <View style={styles.privilegesWrap}>
                {PRIVILEGE_COLUMNS.map((priv) => {
                  const enabled = tier.privileges[priv.key];
                  return (
                    <View
                      key={priv.key}
                      style={[
                        styles.privilegePill,
                        enabled
                          ? {
                              backgroundColor: isFeatured ? theme.mintPillBg : theme.surfaceAlt,
                              borderColor: isFeatured ? theme.primaryLight : theme.border,
                            }
                          : {
                              backgroundColor: 'transparent',
                              borderColor: isFeatured ? theme.glassOnGreenBorder : theme.border,
                              opacity: 0.45,
                            },
                      ]}>
                      <ThemedText
                        style={[
                          styles.privilegeText,
                          {
                            color: isFeatured
                              ? theme.textOnGreen
                              : enabled
                                ? theme.badgeText
                                : theme.textSecondary,
                          },
                        ]}>
                        {enabled ? '✓ ' : '— '}
                        {priv.label}
                      </ThemedText>
                    </View>
                  );
                })}
              </View>

              {/* Feature List */}
              <View style={styles.featuresList}>
                {tier.features.map((feature) => (
                  <View key={feature} style={styles.featureRow}>
                    <SymbolView
                      name={{
                        ios: 'checkmark.circle.fill',
                        android: 'check_circle',
                        web: 'check_circle',
                      }}
                      size={16}
                      tintColor={isFeatured ? theme.primaryLight : theme.primary}
                    />
                    <ThemedText
                      style={[
                        styles.featureText,
                        { color: isFeatured ? theme.textOnGreen : theme.text },
                      ]}>
                      {feature}
                    </ThemedText>
                  </View>
                ))}
              </View>

              <Pressable
                onPress={() => handleSelectTier(tier)}
                style={({ pressed }) => [
                  styles.tierButton,
                  {
                    backgroundColor: isFeatured ? theme.textOnGreen : theme.primary,
                  },
                  pressed && styles.pressed,
                ]}>
                <ThemedText
                  type="smallBold"
                  style={{ color: isFeatured ? theme.primaryDark : theme.textOnGreen }}>
                  {tier.ctaLabel}
                </ThemedText>
                <SymbolView
                  name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
                  size={14}
                  tintColor={isFeatured ? theme.primaryDark : theme.textOnGreen}
                />
              </Pressable>
            </View>
          );
        })}
      </View>

      {/* Full Pricing Page Enhancements: Unit & Earnings Estimator, Comparison Matrix, FAQ */}
      {!isPreview ? (
        <View style={styles.fullExtras}>
          {/* Interactive Energy Estimator */}
          <View
            style={[
              styles.estimatorCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <View style={styles.estimatorHeader}>
              <ThemedText type="smallBold" style={[styles.matrixTitle, { color: theme.badgeText }]}>
                {ARENA_GH2.toUpperCase()} MONTHLY UNIT & EARNINGS ESTIMATOR
              </ThemedText>
              <ThemedText themeColor="textSecondary" style={styles.estimatorSubtitle}>
                {selectedProfile.description}
              </ThemedText>
            </View>

            <View style={styles.profilePills}>
              {ENERGY_PROFILES.map((profile) => {
                const active = profile.id === selectedProfile.id;
                return (
                  <Pressable
                    key={profile.id}
                    onPress={() => setSelectedProfileId(profile.id)}
                    style={({ pressed }) => [
                      styles.profilePill,
                      {
                        backgroundColor: active ? theme.primary : theme.backgroundElement,
                        borderColor: active ? theme.primary : theme.border,
                      },
                      pressed && styles.pressed,
                    ]}>
                    <ThemedText
                      type="smallBold"
                      style={{ color: active ? theme.textOnGreen : theme.text }}>
                      {profile.label}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.estimatorResults}>
              <View
                style={[
                  styles.estimatorStat,
                  { backgroundColor: theme.backgroundElement, borderColor: theme.border },
                ]}>
                <ThemedText style={[styles.estimatorStatLabel, { color: theme.textSecondary }]}>
                  Basic Unit Spend ({selectedProfile.kwhPerMonth} kWh)
                </ThemedText>
                <ThemedText style={[styles.estimatorStatValue, { color: theme.text }]}>
                  ~${basicMonthlyCost} / mo
                </ThemedText>
              </View>

              <View
                style={[
                  styles.estimatorStat,
                  { backgroundColor: theme.surfaceAlt, borderColor: theme.primary },
                ]}>
                <ThemedText style={[styles.estimatorStatLabel, { color: theme.badgeText }]}>
                  Est. Seller / Premium / Platinum Payout
                </ThemedText>
                <ThemedText style={[styles.estimatorStatValue, { color: theme.primary }]}>
                  +${sellerMonthlyEarnings} / mo
                </ThemedText>
              </View>
            </View>
          </View>

          {/* Comparison Matrix */}
          <View
            style={[
              styles.matrixCard,
              { backgroundColor: theme.backgroundElement, borderColor: theme.border },
            ]}>
            <ThemedText type="smallBold" style={[styles.matrixTitle, { color: theme.badgeText }]}>
              PLAN PRIVILEGES AT A GLANCE
            </ThemedText>

            <View style={styles.matrixHeaderRow}>
              <ThemedText type="smallBold" style={[styles.matrixPlanCol, { color: theme.text }]}>
                Plan
              </ThemedText>
              {PRIVILEGE_COLUMNS.map((col) => (
                <ThemedText
                  key={col.key}
                  type="smallBold"
                  style={[styles.matrixCheckCol, { color: theme.textSecondary }]}>
                  {col.label}
                </ThemedText>
              ))}
            </View>

            {PRICING_TIERS.map((tier) => (
              <View key={tier.id} style={[styles.matrixRow, { borderTopColor: theme.border }]}>
                <ThemedText type="smallBold" style={[styles.matrixPlanCol, { color: theme.text }]}>
                  {tier.name}
                </ThemedText>
                {PRIVILEGE_COLUMNS.map((col) => {
                  const enabled = tier.privileges[col.key];
                  return (
                    <View key={col.key} style={styles.matrixCheckCol}>
                      {enabled ? (
                        <SymbolView
                          name={{
                            ios: 'checkmark.circle.fill',
                            android: 'check_circle',
                            web: 'check_circle',
                          }}
                          size={18}
                          tintColor={theme.primary}
                        />
                      ) : (
                        <ThemedText themeColor="textSecondary">—</ThemedText>
                      )}
                    </View>
                  );
                })}
              </View>
            ))}
          </View>

          {/* Pricing & Arena-gh₂ FAQ Accordion */}
          <View style={styles.faqWrap}>
            <ThemedText type="smallBold" style={[styles.matrixTitle, { color: theme.badgeText }]}>
              FREQUENTLY ASKED QUESTIONS
            </ThemedText>
            <FaqAccordion items={PRICING_FAQS} defaultOpenId={PRICING_FAQS[0].id} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.four,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleTrack: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.one,
    borderRadius: 999,
    borderWidth: 1,
    gap: Spacing.one,
  },
  toggleOption: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 3,
    borderRadius: 999,
  },
  toggleAnnualOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
  },
  saveBadge: {
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
    borderRadius: 999,
  },
  saveBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  tierCard: {
    flexGrow: 1,
    flexBasis: 230,
    borderRadius: Spacing.four,
    borderWidth: 1.5,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  tierTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  tierTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  tierIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierName: {
    fontSize: 20,
    fontWeight: '700',
  },
  tierBadge: {
    paddingHorizontal: Spacing.two + 2,
    paddingVertical: Spacing.one,
    borderRadius: 999,
  },
  tierBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  priceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    gap: Spacing.one + 2,
  },
  priceLabel: {
    fontSize: 22,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  billingCycle: {
    fontSize: 13,
    fontWeight: '500',
  },
  tierSummary: {
    fontSize: 14,
    lineHeight: 20,
  },
  privilegesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one + 2,
  },
  privilegePill: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: 8,
    borderWidth: 1,
  },
  privilegeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  featuresList: {
    gap: Spacing.two,
    flexGrow: 1,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  featureText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
  tierButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two + 4,
    paddingHorizontal: Spacing.three,
    borderRadius: 999,
    marginTop: Spacing.one,
  },
  pressed: {
    opacity: 0.8,
  },
  fullExtras: {
    gap: Spacing.four,
  },
  estimatorCard: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  estimatorHeader: {
    gap: Spacing.one,
  },
  estimatorSubtitle: {
    fontSize: 14,
  },
  profilePills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  profilePill: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  estimatorResults: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  estimatorStat: {
    flexGrow: 1,
    flexBasis: 220,
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  estimatorStatLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  estimatorStatValue: {
    fontSize: 22,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  matrixCard: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    padding: Spacing.four,
    gap: Spacing.two,
  },
  matrixTitle: {
    letterSpacing: 0.8,
    marginBottom: Spacing.one,
  },
  matrixHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two,
  },
  matrixRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two + 2,
    borderTopWidth: 1,
  },
  matrixPlanCol: {
    flex: 1.4,
    fontSize: 14,
  },
  matrixCheckCol: {
    flex: 1,
    alignItems: 'center',
    textAlign: 'center',
    fontSize: 12,
  },
  faqWrap: {
    gap: Spacing.two,
  },
});
