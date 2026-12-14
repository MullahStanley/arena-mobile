import { router } from 'expo-router';
import Head from 'expo-router/head';
import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { MobileNavbar } from '@/components/mobile-navbar';
import { ScreenShell } from '@/components/screen-shell';
import { AboutSection } from '@/components/sections/about-section';
import { ContactsSection } from '@/components/sections/contacts-section';
import { PricingSection } from '@/components/sections/pricing-section';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { ARENA_GH2 } from '@/data/arena-content';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const theme = useTheme();

  return (
    <ScreenShell hasNativeHeader={Platform.OS !== 'web'}>
      <Head>
        <title>Arena — Clean Green Energy for Africa | Arena-gh₂</title>
        <meta
          name="description"
          content="Arena brings affordable clean electricity units, solar installation, and green energy trading to homes and businesses across Africa using the Arena-gh₂ green hydrogen platform."
        />
        <meta name="keywords" content="green energy Africa, solar power, Arena-gh2, clean electricity, hydrogen storage" />
        <meta property="og:title" content="Arena — Clean Green Energy for Africa" />
        <meta property="og:description" content="Buy clean electricity units, sell surplus solar power, or get solar panels installed with Arena across Africa." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="robots" content="index, follow" />
      </Head>
      <MobileNavbar />

      {/* Hero Section */}
      <View
        style={[
          styles.heroCard,
          { backgroundColor: theme.backgroundDeep, borderColor: theme.primary },
        ]}>
        <View style={[styles.heroPill, { backgroundColor: theme.glassOnGreen }]}>
          <SymbolView
            name={{ ios: 'leaf.fill', android: 'eco', web: 'eco' }}
            size={14}
            tintColor={theme.mint}
          />
          <ThemedText style={[styles.heroPillText, { color: theme.mint }]}>
            Arena · Clean Energy for Africa
          </ThemedText>
        </View>

        <ThemedText style={[styles.heroTitle, { color: theme.textOnGreen }]}>
          Green power for Africa, anchored by {ARENA_GH2}
        </ThemedText>

        <ThemedText style={[styles.heroSubtitle, { color: theme.textOnGreenMuted }]}>
          Buy affordable clean electricity units, monetize your existing solar or green energy
          setup, or let Arena install and maintain solar panels connected directly to the{' '}
          {ARENA_GH2} grid.
        </ThemedText>

        <View style={styles.heroActions}>
          <Pressable
            onPress={() => router.push('/pricing')}
            style={({ pressed }) => [
              styles.heroPrimaryBtn,
              { backgroundColor: theme.textOnGreen },
              pressed && styles.pressed,
            ]}>
            <ThemedText type="smallBold" style={{ color: theme.primaryDark }}>
              View Pricing Plans
            </ThemedText>
            <SymbolView
              name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
              size={14}
              tintColor={theme.primaryDark}
            />
          </Pressable>

          <Pressable
            onPress={() => router.push('/about')}
            style={({ pressed }) => [
              styles.heroSecondaryBtn,
              { borderColor: theme.mint },
              pressed && styles.pressed,
            ]}>
            <ThemedText type="smallBold" style={{ color: theme.textOnGreen }}>
              Explore {ARENA_GH2}
            </ThemedText>
          </Pressable>
        </View>
      </View>

      {/* About Section */}
      <View style={[styles.dividerSection, { borderTopColor: theme.border }]}>
        <AboutSection mode="preview" />
      </View>

      {/* Pricing Section */}
      <View style={[styles.dividerSection, { borderTopColor: theme.border }]}>
        <PricingSection mode="preview" />
      </View>

      {/* Contacts Section */}
      <View style={[styles.dividerSection, { borderTopColor: theme.border }]}>
        <ContactsSection mode="preview" />
      </View>

      {/* Footer */}
      <View
        style={[
          styles.footer,
          { backgroundColor: theme.backgroundElement, borderColor: theme.border },
        ]}>
        <View style={styles.footerBrand}>
          <ThemedText type="smallBold" style={{ color: theme.text }}>
            Arena · {ARENA_GH2}
          </ThemedText>
          <ThemedText style={[styles.footerNote, { color: theme.textSecondary }]}>
            Bringing green energy to Africa.
          </ThemedText>
        </View>

        <View style={styles.footerLinks}>
          <Pressable onPress={() => router.push('/about')}>
            <ThemedText type="smallBold" style={{ color: theme.primary }}>
              About
            </ThemedText>
          </Pressable>
          <Pressable onPress={() => router.push('/pricing')}>
            <ThemedText type="smallBold" style={{ color: theme.primary }}>
              Pricing
            </ThemedText>
          </Pressable>
          <Pressable onPress={() => router.push('/contacts')}>
            <ThemedText type="smallBold" style={{ color: theme.primary }}>
              Contacts
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    padding: Spacing.five,
    gap: Spacing.three,
  },
  heroPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 2,
    borderRadius: 999,
  },
  heroPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  heroTitle: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
  },
  heroSubtitle: {
    fontSize: 16,
    lineHeight: 24,
  },
  heroActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two + 4,
    marginTop: Spacing.one,
  },
  heroPrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three - 2,
    borderRadius: 999,
  },
  heroSecondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three - 2,
    borderRadius: 999,
    borderWidth: 1.5,
  },
  pressed: {
    opacity: 0.78,
  },
  dividerSection: {
    borderTopWidth: 1,
    paddingTop: Spacing.five,
  },
  footer: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.three + 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  footerBrand: {
    gap: Spacing.half,
  },
  footerNote: {
    fontSize: 13,
  },
  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.four,
  },
});
