import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro: string;
}

export function PageHero({ eyebrow, title, intro }: PageHeroProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();

  const opacity = useSharedValue(reducedMotion ? 1 : 0);
  const translateY = useSharedValue(reducedMotion ? 0 : 18);

  useEffect(() => {
    if (reducedMotion) return;
    opacity.value = withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) });
    translateY.value = withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) });
  }, [opacity, reducedMotion, translateY]);

  const titleAnimStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
          borderBottomColor: theme.border,
        },
      ]}>
      <View style={styles.eyebrowRow}>
        <View style={[styles.eyebrowRule, { backgroundColor: theme.accent }]} />
        <ThemedText type="eyebrow">{eyebrow}</ThemedText>
      </View>

      <Animated.View style={titleAnimStyle}>
        <ThemedText type="displayXl" style={{ color: theme.text }}>
          {title}
        </ThemedText>
      </Animated.View>

      <View style={[styles.introWrap, { borderLeftColor: theme.primary }]}>
        <ThemedText style={{ color: theme.textSecondary }}>{intro}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 28,
    borderBottomWidth: 1,
    gap: 16,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  eyebrowRule: {
    height: 1,
    width: 36,
  },
  introWrap: {
    borderLeftWidth: 2,
    paddingLeft: 16,
  },
});
