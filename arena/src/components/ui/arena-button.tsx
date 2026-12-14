import * as Haptics from 'expo-haptics';
import React from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ArenaButtonVariant = 'lime' | 'ink' | 'frame' | 'frame-light' | 'accent';
export type ArenaButtonSize = 'md' | 'lg' | 'xl';

export interface ArenaButtonProps {
  label: string;
  onPress: () => void;
  variant?: ArenaButtonVariant;
  size?: ArenaButtonSize;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  fullWidth?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ArenaButton({
  label,
  onPress,
  variant = 'lime',
  size = 'lg',
  disabled = false,
  icon,
  style,
  fullWidth = false,
}: ArenaButtonProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const bgByVariant: Record<ArenaButtonVariant, string> = {
    lime: theme.primary,
    ink: theme.ink,
    frame: 'transparent',
    'frame-light': 'transparent',
    accent: theme.accent,
  };

  const textByVariant: Record<ArenaButtonVariant, string> = {
    lime: theme.primaryForeground,
    ink: theme.inkForeground,
    frame: theme.text,
    'frame-light': theme.inkForeground,
    accent: theme.accentForeground,
  };

  const borderByVariant: Record<ArenaButtonVariant, string> = {
    lime: theme.primary,
    ink: theme.ink,
    frame: theme.borderStrong,
    'frame-light': theme.inkBorder,
    accent: theme.accent,
  };

  const heightBySize: Record<ArenaButtonSize, number> = {
    md: 42,
    lg: 48,
    xl: 54,
  };

  const handlePressIn = () => {
    if (!reducedMotion) {
      scale.set(withTiming(0.975, { duration: 90 }));
    }
  };

  const handlePressOut = () => {
    if (!reducedMotion) {
      scale.set(withTiming(1, { duration: 120 }));
    }
  };

  const handlePress = () => {
    if (disabled) return;
    if (process.env.EXPO_OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[
        styles.base,
        {
          backgroundColor: bgByVariant[variant],
          borderColor: borderByVariant[variant],
          minHeight: heightBySize[size],
          opacity: disabled ? 0.5 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        animatedStyle,
        style,
      ]}>
      <View style={styles.inner}>
        <ThemedText
          style={[
            styles.label,
            {
              color: textByVariant[variant],
              fontSize: size === 'xl' ? 12 : 11,
            },
          ]}>
          {label}
        </ThemedText>
        {icon}
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    paddingHorizontal: 22,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontFamily: Fonts.monoSemi,
    textTransform: 'uppercase',
    letterSpacing: 1.6,
  },
});
