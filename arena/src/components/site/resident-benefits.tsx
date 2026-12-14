import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { RESIDENT_BENEFITS } from '@/lib/system-model';

export function ResidentBenefits() {
  const theme = useTheme();

  return (
    <View style={[styles.section, { backgroundColor: theme.secondary, borderTopColor: theme.border }]}>
      <View style={styles.header}>
        <ThemedText type="eyebrow">Resident lease benefits</ThemedText>
        <ThemedText type="display" style={{ color: theme.text }}>
          Host solar. Share capacity. Reduce your lease.
        </ThemedText>
      </View>

      <View style={styles.cards}>
        {RESIDENT_BENEFITS.map((benefit, idx) => (
          <View
            key={benefit.title}
            style={[
              styles.card,
              {
                backgroundColor: theme.card,
                borderColor: theme.borderStrong,
              },
            ]}>
            <ThemedText style={[styles.index, { color: theme.accent }]}>
              {`0${idx + 1}`}
            </ThemedText>
            <ThemedText type="displaySm" style={{ color: theme.text }}>
              {benefit.title}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {benefit.text}
            </ThemedText>
          </View>
        ))}
      </View>

      <ThemedText style={[styles.note, { color: theme.textSecondary }]}>
        Rebates, Vacation Mode discounts, and optional EV charging terms are confirmed in your
        individual equipment lease and estate agreements.
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    borderTopWidth: 1,
    gap: 20,
  },
  header: {
    gap: 8,
  },
  cards: {
    gap: 12,
  },
  card: {
    borderWidth: 1,
    padding: 18,
    gap: 6,
  },
  index: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  note: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    lineHeight: 18,
  },
});
