import { router, usePathname } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ResidentInterestForm } from '@/components/site/forms';
import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const POPUP_DELAY_MS = 6000;

export function ResidentInterestPopup() {
  const theme = useTheme();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<'invitation' | 'form'>('invitation');
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    if (pathname === '/privacy' || pathname === '/express-interest' || pathname === '/contacts') {
      return;
    }

    const timer = setTimeout(() => {
      setVisible(true);
    }, POPUP_DELAY_MS);

    return () => clearTimeout(timer);
  }, [dismissed, pathname]);

  const close = () => {
    setVisible(false);
    setDismissed(true);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={close}>
      <View style={styles.backdrop}>
        <View
          style={[
            styles.dialog,
            {
              backgroundColor: theme.card,
              borderColor: theme.ink,
              shadowColor: theme.ink,
            },
          ]}>
          <View style={[styles.topBar, { backgroundColor: theme.primary }]}>
            <ThemedText style={[styles.topLabel, { color: theme.primaryForeground }]}>
              RESIDENT INVITATION
            </ThemedText>
            <Pressable onPress={close} hitSlop={10} accessibilityLabel="Close popup">
              <SymbolView
                name={{ ios: 'xmark', android: 'close', web: 'close' }}
                size={18}
                tintColor={theme.primaryForeground}
              />
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.body}>
            {step === 'invitation' ? (
              <>
                <ThemedText type="eyebrow">Live in a gated community?</ThemedText>
                <ThemedText type="display" style={{ color: theme.text }}>
                  Keep your home running.
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  ARENA installs a dedicated lithium battery, hybrid inverter and Energy Router in
                  participating homes — zero upfront cost, shared underground backup, and
                  lease-to-own in up to 9 years.
                </ThemedText>

                <View style={[styles.highlightBox, { backgroundColor: theme.secondary, borderColor: theme.border }]}>
                  <ThemedText type="smallBold" style={{ color: theme.text }}>
                    • ~29% lower indicative lease vs baseline KPLC
                  </ThemedText>
                  <ThemedText type="smallBold" style={{ color: theme.text }}>
                    • Keep your KPLC meter with zero back-feed
                  </ThemedText>
                </View>

                <View style={styles.actions}>
                  <ArenaButton
                    label="Yes — express my interest"
                    variant="lime"
                    size="lg"
                    fullWidth
                    onPress={() => setStep('form')}
                  />
                  <ArenaButton
                    label="Talk to ARENA"
                    variant="frame"
                    size="md"
                    fullWidth
                    onPress={() => {
                      close();
                      router.push('/contacts');
                    }}
                  />
                  <Pressable onPress={close} style={styles.notNowBtn}>
                    <ThemedText style={[styles.notNowText, { color: theme.textSecondary }]}>
                      Not now
                    </ThemedText>
                  </Pressable>
                </View>
              </>
            ) : (
              <>
                <Pressable onPress={() => setStep('invitation')} style={styles.backLink}>
                  <ThemedText style={[styles.backText, { color: theme.accent }]}>
                    ← BACK
                  </ThemedText>
                </Pressable>
                <ThemedText type="displaySm" style={{ color: theme.text }}>
                  Express your interest
                </ThemedText>
                <ResidentInterestForm onSuccess={() => setTimeout(close, 1400)} />
              </>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(9, 22, 16, 0.72)',
    justifyContent: 'center',
    padding: 18,
  },
  dialog: {
    borderWidth: 2,
    maxHeight: '88%',
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  topLabel: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  body: {
    padding: 20,
    gap: 12,
  },
  highlightBox: {
    borderWidth: 1,
    padding: 12,
    gap: 6,
  },
  actions: {
    gap: 10,
    marginTop: 4,
  },
  notNowBtn: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  notNowText: {
    fontFamily: Fonts.mono,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  backLink: {
    alignSelf: 'flex-start',
  },
  backText: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.3,
  },
});
