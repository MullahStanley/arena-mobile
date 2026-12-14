import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { useTheme } from '@/hooks/use-theme';

export function CtaBand() {
  const theme = useTheme();

  return (
    <View style={[styles.band, { backgroundColor: theme.ink }]}>
      <View style={[styles.topRule, { backgroundColor: theme.primary }]} />
      <View style={styles.inner}>
        <ThemedText style={[styles.eyebrow, { color: theme.primary }]} type="eyebrow">
          Get started
        </ThemedText>
        <ThemedText type="display" style={{ color: theme.inkForeground }}>
          Ready to power your estate?
        </ThemedText>
        <ThemedText style={{ color: theme.inkMuted }}>
          Book a site visit for your gated community, or walk through how ARENA’s shared backup
          network operates alongside KPLC.
        </ThemedText>
        <View style={styles.actions}>
          <ArenaButton
            label="Book a site visit"
            variant="lime"
            size="lg"
            onPress={() => router.push('/contacts')}
          />
          <ArenaButton
            label="See how it works"
            variant="frame-light"
            size="lg"
            onPress={() => router.push('/how-it-works')}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  band: {
    overflow: 'hidden',
  },
  topRule: {
    height: 2,
    width: '100%',
  },
  inner: {
    paddingHorizontal: 20,
    paddingVertical: 36,
    gap: 14,
  },
  eyebrow: {
    letterSpacing: 2.2,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 6,
  },
});
