import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { ABOUT_CONTENT, ARENA_GH2 } from '@/data/arena-content';
import { useTheme } from '@/hooks/use-theme';

interface AboutSectionProps {
  mode?: 'preview' | 'full';
}

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Solar & Green Capture',
    detail:
      'Rooftop solar panels and renewable microgrids harvest abundant African sunlight throughout the day.',
  },
  {
    step: '02',
    title: `${ARENA_GH2} Storage`,
    detail: `Surplus clean power is stored through the ${ARENA_GH2} green hydrogen reserve for round-the-clock reliability.`,
  },
  {
    step: '03',
    title: 'Local Grid Exchange',
    detail:
      'Homes and businesses buy clean units on demand while solar owners sell excess power back to the community.',
  },
];

/**
 * Shared About Arena & Arena-gh₂ section rendered on Home and on the dedicated About page.
 */
export function AboutSection({ mode = 'full' }: AboutSectionProps) {
  const theme = useTheme();
  const isPreview = mode === 'preview';

  return (
    <View style={styles.section}>
      <SectionHeader
        eyebrow={ABOUT_CONTENT.eyebrow}
        title={ABOUT_CONTENT.headline}
        subtitle={ABOUT_CONTENT.summary}
        actionLabel={isPreview ? 'About Page' : undefined}
        actionHref={isPreview ? '/about' : undefined}
      />

      {/* Deep Forest Green Highlight Card for Arena-gh₂ */}
      <View
        style={[
          styles.gh2Banner,
          { backgroundColor: theme.backgroundDeep, borderColor: theme.primary },
        ]}>
        <View style={styles.gh2Header}>
          <View style={[styles.gh2Badge, { backgroundColor: theme.primaryLight }]}>
            <SymbolView
              name={{ ios: 'leaf.fill', android: 'eco', web: 'eco' }}
              size={14}
              tintColor={theme.deepInkOnMint}
            />
            <ThemedText style={[styles.gh2BadgeText, { color: theme.deepInkOnMint }]}>
              {ARENA_GH2} Technology
            </ThemedText>
          </View>
          <ThemedText style={[styles.gh2Tag, { color: theme.textOnGreenMuted }]}>
            Clean Energy Across Africa
          </ThemedText>
        </View>

        <ThemedText style={[styles.gh2Headline, { color: theme.textOnGreen }]}>
          Built for Africa&apos;s sunshine. Stabilized by {ARENA_GH2}.
        </ThemedText>

        <ThemedText style={[styles.gh2Body, { color: theme.textOnGreenMuted }]}>
          {ABOUT_CONTENT.story}
        </ThemedText>

        {/* Hairline Stats Band */}
        <View
          style={[
            styles.statsBand,
            {
              backgroundColor: theme.glassOnGreenSoft,
              borderColor: theme.glassOnGreenBorder,
            },
          ]}>
          {ABOUT_CONTENT.metrics.map((metric, index) => (
            <View
              key={metric.label}
              style={[
                styles.metricCard,
                index > 0 && { borderLeftColor: theme.glassOnGreenBorder },
              ]}>
              <ThemedText style={[styles.metricValue, { color: theme.textOnGreen }]}>
                {metric.value}
              </ThemedText>
              <ThemedText style={[styles.metricLabel, { color: theme.textOnGreenMuted }]}>
                {metric.label}
              </ThemedText>
            </View>
          ))}
        </View>
      </View>

      {/* Core Pillars */}
      <View style={styles.pillarsGrid}>
        {ABOUT_CONTENT.pillars.map((pillar) => (
          <View
            key={pillar.id}
            style={[
              styles.pillarCard,
              { backgroundColor: theme.backgroundElement, borderColor: theme.border },
            ]}>
            <View style={[styles.iconCircle, { backgroundColor: theme.surfaceAlt }]}>
              <SymbolView
                name={{ ios: pillar.iosIcon, android: pillar.androidIcon, web: pillar.androidIcon }}
                size={20}
                tintColor={theme.primary}
              />
            </View>
            <ThemedText type="smallBold" style={[styles.pillarTitle, { color: theme.text }]}>
              {pillar.title}
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.pillarDescription}>
              {pillar.description}
            </ThemedText>
          </View>
        ))}
      </View>

      {/* Full-page deep dive */}
      {!isPreview ? (
        <View style={styles.fullExtras}>
          <View
            style={[
              styles.flowCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}>
            <ThemedText type="smallBold" style={[styles.flowHeading, { color: theme.badgeText }]}>
              HOW {ARENA_GH2.toUpperCase()} WORKS
            </ThemedText>
            <View style={styles.stepsGrid}>
              {HOW_IT_WORKS_STEPS.map((item) => (
                <View
                  key={item.step}
                  style={[
                    styles.stepBox,
                    { backgroundColor: theme.backgroundElement, borderColor: theme.border },
                  ]}>
                  <View style={[styles.stepNumberPill, { backgroundColor: theme.primary }]}>
                    <ThemedText style={[styles.stepNumber, { color: theme.textOnGreen }]}>
                      {item.step}
                    </ThemedText>
                  </View>
                  <ThemedText type="smallBold" style={[styles.stepTitle, { color: theme.text }]}>
                    {item.title}
                  </ThemedText>
                  <ThemedText themeColor="textSecondary" style={styles.stepDetail}>
                    {item.detail}
                  </ThemedText>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.ctaRow}>
            <Pressable
              onPress={() => router.push('/pricing')}
              style={({ pressed }) => [
                styles.primaryCta,
                { backgroundColor: theme.primary },
                pressed && styles.pressed,
              ]}>
              <ThemedText type="smallBold" style={{ color: theme.textOnGreen }}>
                Explore Energy Plans
              </ThemedText>
              <SymbolView
                name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
                size={15}
                tintColor={theme.textOnGreen}
              />
            </Pressable>

            <Pressable
              onPress={() => router.push('/contacts')}
              style={({ pressed }) => [
                styles.secondaryCta,
                { backgroundColor: theme.surface, borderColor: theme.primary },
                pressed && styles.pressed,
              ]}>
              <ThemedText type="smallBold" style={{ color: theme.primary }}>
                Partner With Arena
              </ThemedText>
            </Pressable>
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
  gh2Banner: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  gh2Header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  gh2Badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 1,
    borderRadius: 999,
  },
  gh2BadgeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  gh2Tag: {
    fontSize: 13,
    fontWeight: '600',
  },
  gh2Headline: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  gh2Body: {
    fontSize: 15,
    lineHeight: 23,
  },
  statsBand: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: Spacing.three,
    borderWidth: 1,
    overflow: 'hidden',
  },
  metricCard: {
    flexGrow: 1,
    flexBasis: 160,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  metricValue: {
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  metricLabel: {
    fontSize: 13,
    lineHeight: 18,
  },
  pillarsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  pillarCard: {
    flexGrow: 1,
    flexBasis: 240,
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillarTitle: {
    fontSize: 16,
  },
  pillarDescription: {
    fontSize: 14,
    lineHeight: 21,
  },
  fullExtras: {
    gap: Spacing.four,
  },
  flowCard: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  flowHeading: {
    letterSpacing: 0.8,
  },
  stepsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  stepBox: {
    flexGrow: 1,
    flexBasis: 220,
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  stepNumberPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.two + 2,
    paddingVertical: Spacing.one,
    borderRadius: 999,
  },
  stepNumber: {
    fontSize: 12,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  stepTitle: {
    fontSize: 16,
  },
  stepDetail: {
    fontSize: 14,
    lineHeight: 20,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  primaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three - 2,
    borderRadius: 999,
  },
  secondaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three - 2,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  pressed: {
    opacity: 0.8,
  },
});
