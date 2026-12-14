import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function ArenaLogo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const theme = useTheme();
  const isLight = tone === 'light';

  return (
    <View style={styles.row}>
      <View
        style={[
          styles.markBox,
          {
            backgroundColor: isLight ? theme.inkForeground : theme.ink,
          },
        ]}>
        <Svg width={24} height={24} viewBox="0 0 24 24">
          <Rect x={2} y={2} width={20} height={20} fill="none" stroke={theme.primary} strokeWidth={2} />
          <Path d="M13 5L7 13H12L11 19L17 11H12L13 5Z" fill={theme.primary} />
        </Svg>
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
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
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
