import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const arenaLogoIcon = require('@/assets/images/favicon.png');

export function ArenaLogo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const theme = useTheme();
  const isLight = tone === 'light';

  return (
    <View style={styles.row}>
      <View
        style={[
          styles.markBox,
          isLight && { backgroundColor: theme.inkForeground, padding: 4 },
        ]}>
        <Image source={arenaLogoIcon} style={styles.logoImage} contentFit="contain" />
      </View>
      <View style={styles.wordmarkWrap}>
        <ThemedText style={[styles.wordmark, { color: theme.brandOrange }]}>ARENA</ThemedText>
        <ThemedText
          style={[
            styles.submark,
            { color: isLight ? theme.inkMuted : theme.textSecondary },
          ]}>
          AFRICA RENEWABLES ADVANCEMENT
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  markBox: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  wordmarkWrap: {
    gap: 1,
  },
  wordmark: {
    fontFamily: Fonts.displayExtra,
    fontSize: 22,
    lineHeight: 22,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  submark: {
    fontFamily: Fonts.mono,
    fontSize: 8.5,
    lineHeight: 11,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
});
