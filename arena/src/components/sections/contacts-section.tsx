import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { SectionHeader } from '@/components/section-header';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { ARENA_GH2, CONTACTS_CONTENT, PRICING_TIERS } from '@/data/arena-content';
import { useTheme } from '@/hooks/use-theme';

interface ContactsSectionProps {
  mode?: 'preview' | 'full';
  initialPlan?: string;
}

const PLAN_OPTIONS = [
  { id: 'general', label: 'General' },
  ...PRICING_TIERS.map((t) => ({ id: t.id, label: t.name })),
];

/**
 * Shared Contacts section for Home preview and full Contacts page with inquiry form.
 */
export function ContactsSection({ mode = 'full', initialPlan }: ContactsSectionProps) {
  const theme = useTheme();
  const isPreview = mode === 'preview';

  const normalizedInitial = PLAN_OPTIONS.some((p) => p.id === initialPlan)
    ? (initialPlan as string)
    : 'general';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(normalizedInitial);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [prevInitialPlan, setPrevInitialPlan] = useState(initialPlan);

  if (initialPlan !== prevInitialPlan) {
    setPrevInitialPlan(initialPlan);
    if (initialPlan && PLAN_OPTIONS.some((p) => p.id === initialPlan)) {
      setSelectedPlan(initialPlan);
      setSubmitted(false);
    }
  }

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <View style={styles.section}>
      <SectionHeader
        eyebrow={CONTACTS_CONTENT.eyebrow}
        title={CONTACTS_CONTENT.headline}
        subtitle={CONTACTS_CONTENT.summary}
        actionLabel={isPreview ? 'Contacts Page' : undefined}
        actionHref={isPreview ? '/contacts' : undefined}
      />

      {/* Contact Channels */}
      <View style={styles.channelsGrid}>
        {CONTACTS_CONTENT.channels.map((channel) => (
          <View
            key={channel.id}
            style={[
              styles.channelCard,
              { backgroundColor: theme.backgroundElement, borderColor: theme.border },
            ]}>
            <View style={[styles.iconBox, { backgroundColor: theme.surfaceAlt }]}>
              <SymbolView
                name={{
                  ios: channel.iosIcon,
                  android: channel.androidIcon,
                  web: channel.androidIcon,
                }}
                size={18}
                tintColor={theme.primary}
              />
            </View>
            <ThemedText style={[styles.channelLabel, { color: theme.textSecondary }]}>
              {channel.label}
            </ThemedText>
            <ThemedText type="smallBold" style={{ color: theme.text }}>
              {channel.value}
            </ThemedText>
            <ThemedText style={[styles.channelDetail, { color: theme.textSecondary }]}>
              {channel.detail}
            </ThemedText>
          </View>
        ))}
      </View>

      {/* Regional Hubs */}
      <View
        style={[
          styles.hubsContainer,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}>
        <ThemedText type="smallBold" style={[styles.hubsTitle, { color: theme.badgeText }]}>
          REGIONAL AFRICAN HUBS
        </ThemedText>
        <View style={styles.hubsGrid}>
          {CONTACTS_CONTENT.hubs.map((hub) => (
            <View
              key={hub.id}
              style={[
                styles.hubCard,
                { backgroundColor: theme.backgroundElement, borderColor: theme.border },
              ]}>
              <View style={styles.hubHeader}>
                <SymbolView
                  name={{
                    ios: 'mappin.and.ellipse',
                    android: 'location_on',
                    web: 'location_on',
                  }}
                  size={16}
                  tintColor={theme.primary}
                />
                <ThemedText type="smallBold" style={{ color: theme.primary }}>
                  {hub.region}
                </ThemedText>
              </View>
              <ThemedText type="smallBold" style={{ color: theme.text }}>
                {hub.city}
              </ThemedText>
              <ThemedText style={[styles.hubAddress, { color: theme.textSecondary }]}>
                {hub.address}
              </ThemedText>
            </View>
          ))}
        </View>
      </View>

      {/* Preview CTA vs Full Interactive Form */}
      {isPreview ? (
        <View
          style={[
            styles.previewBanner,
            { backgroundColor: theme.backgroundDeep, borderColor: theme.primary },
          ]}>
          <View style={styles.previewBannerText}>
            <ThemedText style={[styles.previewTitle, { color: theme.textOnGreen }]}>
              Ready to join the {ARENA_GH2} network?
            </ThemedText>
            <ThemedText style={[styles.previewSubtitle, { color: theme.textOnGreenMuted }]}>
              Message our team for Basic unit onboarding, Seller connections, or Premium/Platinum
              solar installations.
            </ThemedText>
          </View>
          <Pressable
            onPress={() => router.push('/contacts')}
            style={({ pressed }) => [
              styles.previewButton,
              { backgroundColor: theme.textOnGreen },
              pressed && styles.pressed,
            ]}>
            <ThemedText type="smallBold" style={{ color: theme.primaryDark }}>
              Contact Arena
            </ThemedText>
            <SymbolView
              name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
              size={14}
              tintColor={theme.primaryDark}
            />
          </Pressable>
        </View>
      ) : (
        <View
          style={[
            styles.formCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}>
          <ThemedText type="smallBold" style={[styles.formHeading, { color: theme.text }]}>
            Send an Energy Inquiry
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.formSubheading}>
            Select a plan or ask about {ARENA_GH2} installations in your area.
          </ThemedText>

          {submitted ? (
            <View
              style={[
                styles.successBox,
                { backgroundColor: theme.surfaceAlt, borderColor: theme.primary },
              ]}>
              <SymbolView
                name={{
                  ios: 'checkmark.circle.fill',
                  android: 'check_circle',
                  web: 'check_circle',
                }}
                size={28}
                tintColor={theme.primary}
              />
              <ThemedText type="smallBold" style={[styles.successTitle, { color: theme.text }]}>
                Inquiry Received
              </ThemedText>
              <ThemedText themeColor="textSecondary" style={styles.successBody}>
                Thank you, {name}. Our {ARENA_GH2} team will respond to {email} regarding your{' '}
                {PLAN_OPTIONS.find((p) => p.id === selectedPlan)?.label ?? 'General'} inquiry.
              </ThemedText>
              <Pressable
                onPress={handleReset}
                style={({ pressed }) => [
                  styles.resetButton,
                  { backgroundColor: theme.primary },
                  pressed && styles.pressed,
                ]}>
                <ThemedText type="smallBold" style={{ color: theme.textOnGreen }}>
                  Send Another Message
                </ThemedText>
              </Pressable>
            </View>
          ) : (
            <View style={styles.formFields}>
              <View style={styles.fieldGroup}>
                <ThemedText type="smallBold" style={{ color: theme.text }}>
                  Plan Interest
                </ThemedText>
                <View style={styles.planPills}>
                  {PLAN_OPTIONS.map((option) => {
                    const active = selectedPlan === option.id;
                    return (
                      <Pressable
                        key={option.id}
                        onPress={() => setSelectedPlan(option.id)}
                        style={({ pressed }) => [
                          styles.planPill,
                          {
                            backgroundColor: active ? theme.primary : theme.backgroundElement,
                            borderColor: active ? theme.primary : theme.border,
                          },
                          pressed && styles.pressed,
                        ]}>
                        <ThemedText
                          type="smallBold"
                          style={{ color: active ? theme.textOnGreen : theme.text }}>
                          {option.label}
                        </ThemedText>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <View style={styles.inputRow}>
                <View style={styles.inputCol}>
                  <ThemedText type="smallBold" style={{ color: theme.text }}>
                    Full Name
                  </ThemedText>
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="e.g. Amina Okafor"
                    placeholderTextColor={theme.textSecondary}
                    style={[
                      styles.input,
                      {
                        backgroundColor: theme.backgroundElement,
                        borderColor: theme.border,
                        color: theme.text,
                      },
                    ]}
                  />
                </View>

                <View style={styles.inputCol}>
                  <ThemedText type="smallBold" style={{ color: theme.text }}>
                    Email Address
                  </ThemedText>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="you@example.com"
                    placeholderTextColor={theme.textSecondary}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={[
                      styles.input,
                      {
                        backgroundColor: theme.backgroundElement,
                        borderColor: theme.border,
                        color: theme.text,
                      },
                    ]}
                  />
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <ThemedText type="smallBold" style={{ color: theme.text }}>
                  Message
                </ThemedText>
                <TextInput
                  value={message}
                  onChangeText={setMessage}
                  placeholder={`Tell us about your location, electricity unit needs, or solar setup for ${ARENA_GH2}...`}
                  placeholderTextColor={theme.textSecondary}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  style={[
                    styles.input,
                    styles.textArea,
                    {
                      backgroundColor: theme.backgroundElement,
                      borderColor: theme.border,
                      color: theme.text,
                    },
                  ]}
                />
              </View>

              {error ? (
                <ThemedText style={[styles.errorText, { color: theme.primary }]}>
                  {error}
                </ThemedText>
              ) : null}

              <Pressable
                onPress={handleSubmit}
                style={({ pressed }) => [
                  styles.submitButton,
                  { backgroundColor: theme.primary },
                  pressed && styles.pressed,
                ]}>
                <SymbolView
                  name={{ ios: 'paperplane.fill', android: 'send', web: 'send' }}
                  size={15}
                  tintColor={theme.textOnGreen}
                />
                <ThemedText type="smallBold" style={{ color: theme.textOnGreen }}>
                  Submit Inquiry
                </ThemedText>
              </Pressable>

              <View style={[styles.trustRow, { borderTopColor: theme.border }]}>
                <View style={styles.trustItem}>
                  <SymbolView
                    name={{ ios: 'bolt.circle.fill', android: 'electric_bolt', web: 'electric_bolt' }}
                    size={14}
                    tintColor={theme.primary}
                  />
                  <ThemedText themeColor="textSecondary" style={styles.trustText}>
                    Replies within 24 hours
                  </ThemedText>
                </View>
                <View style={styles.trustItem}>
                  <SymbolView
                    name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }}
                    size={14}
                    tintColor={theme.primary}
                  />
                  <ThemedText themeColor="textSecondary" style={styles.trustText}>
                    Direct {ARENA_GH2} regional engineers
                  </ThemedText>
                </View>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: Spacing.four,
  },
  channelsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  channelCard: {
    flexGrow: 1,
    flexBasis: 220,
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.three,
    gap: Spacing.one + 2,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.one,
  },
  channelLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  channelDetail: {
    fontSize: 13,
  },
  hubsContainer: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  hubsTitle: {
    letterSpacing: 0.8,
  },
  hubsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  hubCard: {
    flexGrow: 1,
    flexBasis: 200,
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  hubHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    marginBottom: Spacing.half,
  },
  hubAddress: {
    fontSize: 13,
    lineHeight: 18,
  },
  previewBanner: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    padding: Spacing.four,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  previewBannerText: {
    flex: 1,
    minWidth: 220,
    gap: Spacing.one,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  previewSubtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  previewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two + 4,
    borderRadius: 999,
  },
  formCard: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  formHeading: {
    fontSize: 20,
  },
  formSubheading: {
    fontSize: 14,
  },
  formFields: {
    gap: Spacing.three,
  },
  fieldGroup: {
    gap: Spacing.two,
  },
  planPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  planPill: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one + 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  inputRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
  },
  inputCol: {
    flexGrow: 1,
    flexBasis: 220,
    gap: Spacing.two,
  },
  input: {
    borderWidth: 1,
    borderRadius: Spacing.three - 4,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 4,
    fontSize: 15,
  },
  textArea: {
    minHeight: 108,
  },
  errorText: {
    fontSize: 13,
    fontWeight: '600',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.three - 2,
    paddingHorizontal: Spacing.four,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  successBox: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.four,
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  successTitle: {
    fontSize: 18,
  },
  successBody: {
    fontSize: 14,
    lineHeight: 21,
  },
  resetButton: {
    marginTop: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 2,
    borderRadius: 999,
  },
  pressed: {
    opacity: 0.78,
  },
  trustRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.three,
    paddingTop: Spacing.three,
    borderTopWidth: 1,
  },
  trustItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + 2,
  },
  trustText: {
    fontSize: 13,
  },
});
