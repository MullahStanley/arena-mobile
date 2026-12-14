import { router } from 'expo-router';
import React from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { useTheme } from '@/hooks/use-theme';
import { WHATSAPP_URL } from '@/lib/site-content';

export function WhatsAppContact() {
  const theme = useTheme();

  return (
    <View style={[styles.band, { backgroundColor: theme.primary, borderTopColor: theme.ink }]}>
      <ThemedText type="display" style={{ color: theme.primaryForeground }}>
        Talk to ARENA about your estate
      </ThemedText>
      <ThemedText style={{ color: theme.primaryForeground, opacity: 0.85 }}>
        Questions about your home, management committee, or estate site survey? Reach us directly.
      </ThemedText>
      <View style={styles.actions}>
        <ArenaButton
          label="Express interest"
          variant="frame"
          size="lg"
          onPress={() => router.push('/express-interest')}
        />
        <ArenaButton
          label="WhatsApp"
          variant="ink"
          size="lg"
          onPress={() => Linking.openURL(WHATSAPP_URL)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  band: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    borderTopWidth: 1,
    gap: 12,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 4,
  },
});
