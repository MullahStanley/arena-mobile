import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import {
  submitEstateEnquiry,
  submitNewsletter,
  submitResidentInterest,
  type BackupNeed,
  type CarportAvailability,
  type ContactRole,
  type RooftopAvailability,
} from '@/lib/supabase-forms';

const ROLE_OPTIONS: { value: ContactRole; label: string }[] = [
  { value: 'estate_manager', label: 'Estate manager' },
  { value: 'committee_member', label: 'Committee' },
  { value: 'developer', label: 'Developer' },
  { value: 'resident', label: 'Resident' },
  { value: 'other', label: 'Other' },
];

const ROOFTOP_OPTIONS: { value: RooftopAvailability; label: string }[] = [
  { value: 'available', label: 'Viable rooftops' },
  { value: 'limited', label: 'Limited' },
  { value: 'unknown', label: 'Not sure' },
];

const CARPORT_OPTIONS: { value: CarportAvailability; label: string }[] = [
  { value: 'available', label: 'Available' },
  { value: 'limited', label: 'Limited' },
  { value: 'none', label: 'None' },
  { value: 'unknown', label: 'Not sure' },
];

const BACKUP_OPTIONS: { value: BackupNeed; label: string }[] = [
  { value: 'lighting', label: 'Lighting' },
  { value: 'wifi', label: 'Wi-Fi' },
  { value: 'fridge', label: 'Fridge' },
  { value: 'tv', label: 'TV' },
  { value: 'security', label: 'Security' },
  { value: 'home_office', label: 'Home office' },
];

function FieldLabel({ label }: { label: string }) {
  const theme = useTheme();
  return (
    <ThemedText style={[styles.fieldLabel, { color: theme.text }]}>
      {label}
    </ThemedText>
  );
}

function ConsentBox({
  checked,
  onToggle,
  label,
  darkSurface = false,
}: {
  checked: boolean;
  onToggle: () => void;
  label: string;
  darkSurface?: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={() => {
        if (process.env.EXPO_OS !== 'web') {
          Haptics.selectionAsync().catch(() => {});
        }
        onToggle();
      }}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      style={styles.consentRow}>
      <View
        style={[
          styles.checkbox,
          {
            borderColor: checked
              ? theme.primary
              : darkSurface
                ? theme.inkBorder
                : theme.borderStrong,
            backgroundColor: checked ? theme.primary : 'transparent',
          },
        ]}>
        {checked && (
          <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            size={14}
            tintColor={theme.primaryForeground}
          />
        )}
      </View>
      <ThemedText
        style={[
          styles.consentText,
          { color: darkSurface ? theme.inkMuted : theme.textSecondary },
        ]}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

export function EstateEnquiryForm({ requestType }: { requestType: 'site_visit' | 'suitability' }) {
  const theme = useTheme();
  const [estateName, setEstateName] = useState('');
  const [location, setLocation] = useState('');
  const [homeCount, setHomeCount] = useState('');
  const [contactRole, setContactRole] = useState<ContactRole>('committee_member');
  const [rooftops, setRooftops] = useState<RooftopAvailability>('available');
  const [carports, setCarports] = useState<CarportAvailability>('available');
  const [backupNeeds, setBackupNeeds] = useState<BackupNeed[]>([
    'lighting',
    'wifi',
    'fridge',
    'security',
  ]);
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const toggleBackup = (item: BackupNeed) => {
    if (process.env.EXPO_OS !== 'web') {
      Haptics.selectionAsync().catch(() => {});
    }
    setBackupNeeds((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setStatus(null);
    const result = await submitEstateEnquiry({
      requestType,
      estateName,
      location,
      homeCount: Number.parseInt(homeCount, 10),
      contactRole,
      ...(requestType === 'suitability' ? { rooftops, carports, backupNeeds } : {}),
      contactName,
      phone,
      email,
      notes,
      consent,
    });
    setSubmitting(false);
    setStatus(result);
    if (result.ok && process.env.EXPO_OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
  };

  const inputStyle = [
    styles.input,
    {
      borderColor: theme.border,
      backgroundColor: theme.background,
      color: theme.text,
    },
  ];

  return (
    <View style={[styles.formCard, { backgroundColor: theme.card, borderColor: theme.borderStrong }]}>
      <View style={styles.fieldGroup}>
        <FieldLabel label="Estate name *" />
        <TextInput
          value={estateName}
          onChangeText={setEstateName}
          placeholder="e.g. Greenview Gardens Estate"
          placeholderTextColor={theme.textSecondary}
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Location *" />
        <TextInput
          value={location}
          onChangeText={setLocation}
          placeholder="e.g. Kasarani, Nairobi"
          placeholderTextColor={theme.textSecondary}
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Approximate number of homes *" />
        <TextInput
          value={homeCount}
          onChangeText={setHomeCount}
          placeholder="e.g. 48"
          placeholderTextColor={theme.textSecondary}
          keyboardType="numeric"
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Your role *" />
        <View style={styles.chipsWrap}>
          {ROLE_OPTIONS.map((opt) => {
            const active = contactRole === opt.value;
            return (
              <Pressable
                key={opt.value}
                onPress={() => setContactRole(opt.value)}
                style={[
                  styles.chip,
                  {
                    borderColor: active ? theme.ink : theme.border,
                    backgroundColor: active ? theme.primary : theme.background,
                  },
                ]}>
                <ThemedText
                  style={[
                    styles.chipText,
                    { color: active ? theme.primaryForeground : theme.textSecondary },
                  ]}>
                  {opt.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
      </View>

      {requestType === 'suitability' && (
        <>
          <View style={styles.fieldGroup}>
            <FieldLabel label="Rooftop solar availability *" />
            <View style={styles.chipsWrap}>
              {ROOFTOP_OPTIONS.map((opt) => {
                const active = rooftops === opt.value;
                return (
                  <Pressable
                    key={opt.value}
                    onPress={() => setRooftops(opt.value)}
                    style={[
                      styles.chip,
                      {
                        borderColor: active ? theme.ink : theme.border,
                        backgroundColor: active ? theme.primary : theme.background,
                      },
                    ]}>
                    <ThemedText
                      style={[
                        styles.chipText,
                        { color: active ? theme.primaryForeground : theme.textSecondary },
                      ]}>
                      {opt.label}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <FieldLabel label="Carport availability *" />
            <View style={styles.chipsWrap}>
              {CARPORT_OPTIONS.map((opt) => {
                const active = carports === opt.value;
                return (
                  <Pressable
                    key={opt.value}
                    onPress={() => setCarports(opt.value)}
                    style={[
                      styles.chip,
                      {
                        borderColor: active ? theme.ink : theme.border,
                        backgroundColor: active ? theme.primary : theme.background,
                      },
                    ]}>
                    <ThemedText
                      style={[
                        styles.chipText,
                        { color: active ? theme.primaryForeground : theme.textSecondary },
                      ]}>
                      {opt.label}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <FieldLabel label="Critical loads to back up *" />
            <View style={styles.chipsWrap}>
              {BACKUP_OPTIONS.map((opt) => {
                const active = backupNeeds.includes(opt.value);
                return (
                  <Pressable
                    key={opt.value}
                    onPress={() => toggleBackup(opt.value)}
                    style={[
                      styles.chip,
                      {
                        borderColor: active ? theme.ink : theme.border,
                        backgroundColor: active ? theme.ink : theme.background,
                      },
                    ]}>
                    <ThemedText
                      style={[
                        styles.chipText,
                        { color: active ? theme.primary : theme.textSecondary },
                      ]}>
                      {opt.label}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </>
      )}

      <View style={styles.fieldGroup}>
        <FieldLabel label="Your name *" />
        <TextInput
          value={contactName}
          onChangeText={setContactName}
          placeholder="Full name"
          placeholderTextColor={theme.textSecondary}
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Phone / WhatsApp *" />
        <TextInput
          value={phone}
          onChangeText={setPhone}
          placeholder="+254 7XX XXX XXX"
          placeholderTextColor={theme.textSecondary}
          keyboardType="phone-pad"
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Email address *" />
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="name@example.com"
          placeholderTextColor={theme.textSecondary}
          keyboardType="email-address"
          autoCapitalize="none"
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Notes (optional)" />
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Anything helpful about your estate, committee, or timeline"
          placeholderTextColor={theme.textSecondary}
          multiline
          numberOfLines={3}
          style={[inputStyle, styles.textarea]}
        />
      </View>

      <ConsentBox
        checked={consent}
        onToggle={() => setConsent((c) => !c)}
        label="I agree for ARENA to contact me regarding this estate enquiry."
      />

      {status && (
        <View
          style={[
            styles.statusBanner,
            {
              backgroundColor: status.ok ? theme.secondary : 'rgba(220, 38, 38, 0.1)',
              borderColor: status.ok ? theme.accent : theme.destructive,
            },
          ]}>
          <ThemedText
            type="small"
            style={{ color: status.ok ? theme.text : theme.destructive }}>
            {status.message}
          </ThemedText>
        </View>
      )}

      <ArenaButton
        label={
          submitting
            ? 'Submitting...'
            : requestType === 'suitability'
              ? 'Request estate assessment'
              : 'Book site visit'
        }
        variant="ink"
        size="xl"
        fullWidth
        disabled={submitting}
        onPress={handleSubmit}
      />
    </View>
  );
}

export function ResidentInterestForm({ onSuccess }: { onSuccess?: () => void }) {
  const theme = useTheme();
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [estateName, setEstateName] = useState('');
  const [location, setLocation] = useState('');
  const [email, setEmail] = useState('');
  const [isResident, setIsResident] = useState(true);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSubmit = async () => {
    setSubmitting(true);
    setStatus(null);
    const result = await submitResidentInterest({
      contactName,
      phone,
      estateName,
      location,
      email,
      isResident,
      consent,
    });
    setSubmitting(false);
    setStatus(result);
    if (result.ok) {
      if (process.env.EXPO_OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      }
      onSuccess?.();
    }
  };

  const inputStyle = [
    styles.input,
    {
      borderColor: theme.border,
      backgroundColor: theme.background,
      color: theme.text,
    },
  ];

  return (
    <View style={[styles.formCard, { backgroundColor: theme.card, borderColor: theme.borderStrong }]}>
      <View style={styles.fieldGroup}>
        <FieldLabel label="Your name *" />
        <TextInput
          value={contactName}
          onChangeText={setContactName}
          placeholder="Full name"
          placeholderTextColor={theme.textSecondary}
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Phone / WhatsApp *" />
        <TextInput
          value={phone}
          onChangeText={setPhone}
          placeholder="+254 7XX XXX XXX"
          placeholderTextColor={theme.textSecondary}
          keyboardType="phone-pad"
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Estate name *" />
        <TextInput
          value={estateName}
          onChangeText={setEstateName}
          placeholder="e.g. Ridgeways Court"
          placeholderTextColor={theme.textSecondary}
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Estate location *" />
        <TextInput
          value={location}
          onChangeText={setLocation}
          placeholder="e.g. Kiambu Road, Nairobi"
          placeholderTextColor={theme.textSecondary}
          style={inputStyle}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="Email (optional)" />
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="name@example.com"
          placeholderTextColor={theme.textSecondary}
          keyboardType="email-address"
          autoCapitalize="none"
          style={inputStyle}
        />
      </View>

      <ConsentBox
        checked={isResident}
        onToggle={() => setIsResident((v) => !v)}
        label="I live in a gated community / residential estate."
      />
      <ConsentBox
        checked={consent}
        onToggle={() => setConsent((c) => !c)}
        label="I agree for ARENA to contact me about bringing shared backup to my estate."
      />

      {status && (
        <View
          style={[
            styles.statusBanner,
            {
              backgroundColor: status.ok ? theme.secondary : 'rgba(220, 38, 38, 0.1)',
              borderColor: status.ok ? theme.accent : theme.destructive,
            },
          ]}>
          <ThemedText
            type="small"
            style={{ color: status.ok ? theme.text : theme.destructive }}>
            {status.message}
          </ThemedText>
        </View>
      )}

      <ArenaButton
        label={submitting ? 'Submitting...' : 'Express my interest'}
        variant="lime"
        size="xl"
        fullWidth
        disabled={submitting}
        onPress={handleSubmit}
      />
    </View>
  );
}

export function NewsletterSignup() {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSubscribe = async () => {
    setSubmitting(true);
    setStatus(null);
    const result = await submitNewsletter(email, consent);
    setSubmitting(false);
    setStatus(result);
    if (result.ok) {
      setEmail('');
    }
  };

  return (
    <View style={styles.newsletterWrap}>
      <ThemedText type="eyebrow" style={{ color: theme.primary }}>
        ARENA newsletter
      </ThemedText>
      <ThemedText type="displaySm" style={{ color: theme.inkForeground }}>
        Stay connected
      </ThemedText>

      <View style={styles.newsletterRow}>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          placeholderTextColor={theme.inkMuted}
          keyboardType="email-address"
          autoCapitalize="none"
          style={[
            styles.newsletterInput,
            {
              borderColor: theme.inkBorder,
              backgroundColor: theme.inkSoft,
              color: theme.inkForeground,
            },
          ]}
        />
        <ArenaButton
          label={submitting ? '...' : 'Subscribe'}
          variant="lime"
          size="md"
          disabled={submitting}
          onPress={handleSubscribe}
        />
      </View>

      <ConsentBox
        checked={consent}
        onToggle={() => setConsent((c) => !c)}
        label="Send me occasional ARENA updates. Read our privacy notice."
        darkSurface
      />

      <Pressable onPress={() => router.push('/privacy')}>
        <ThemedText style={[styles.privacyLink, { color: theme.primary }]}>
          VIEW PRIVACY POLICY →
        </ThemedText>
      </Pressable>

      {status && (
        <ThemedText
          type="small"
          style={{ color: status.ok ? theme.primary : theme.destructive }}>
          {status.message}
        </ThemedText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  formCard: {
    borderWidth: 1,
    padding: 20,
    gap: 14,
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: Fonts.sans,
    fontSize: 15,
  },
  textarea: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipText: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  consentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 2,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  consentText: {
    flex: 1,
    fontFamily: Fonts.sans,
    fontSize: 13,
    lineHeight: 19,
  },
  statusBanner: {
    borderWidth: 1,
    padding: 12,
  },
  newsletterWrap: {
    gap: 10,
  },
  newsletterRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'stretch',
  },
  newsletterInput: {
    flex: 1,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontFamily: Fonts.sans,
    fontSize: 14,
  },
  privacyLink: {
    fontFamily: Fonts.monoSemi,
    fontSize: 10,
    letterSpacing: 1.4,
  },
});
