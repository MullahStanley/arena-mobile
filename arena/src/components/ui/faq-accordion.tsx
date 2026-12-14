import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import type { PricingFaqItem } from '@/data/arena-content';
import { useTheme } from '@/hooks/use-theme';

interface FaqAccordionProps {
  items: PricingFaqItem[];
  defaultOpenId?: string;
}

/**
 * Single-open FAQ accordion on hairline dividers using theme tokens.
 */
export function FaqAccordion({ items, defaultOpenId }: FaqAccordionProps) {
  const theme = useTheme();
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      {items.map((item, idx) => {
        const isOpen = openId === item.id;

        return (
          <View
            key={item.id}
            style={[
              styles.row,
              idx > 0 && { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Pressable
              onPress={() => toggleItem(item.id)}
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              style={({ pressed }) => [styles.trigger, pressed && styles.pressed]}>
              <ThemedText
                type="smallBold"
                style={[styles.question, { color: isOpen ? theme.primary : theme.text }]}>
                {item.question}
              </ThemedText>

              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor: isOpen ? theme.primary : theme.backgroundElement,
                    borderColor: isOpen ? theme.primary : theme.border,
                  },
                ]}>
                <SymbolView
                  name={{
                    ios: 'chevron.right',
                    android: 'chevron_right',
                    web: 'chevron_right',
                  }}
                  size={14}
                  tintColor={isOpen ? theme.textOnGreen : theme.primary}
                  style={{ transform: [{ rotate: isOpen ? '90deg' : '0deg' }] }}
                />
              </View>
            </Pressable>

            {isOpen ? (
              <Animated.View entering={FadeIn.duration(180)} style={styles.answerWrap}>
                <ThemedText themeColor="textSecondary" style={styles.answer}>
                  {item.answer}
                </ThemedText>
              </Animated.View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: Spacing.four,
    borderWidth: 1,
    overflow: 'hidden',
  },
  row: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  pressed: {
    opacity: 0.78,
  },
  question: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  answerWrap: {
    paddingTop: Spacing.two,
    paddingRight: Spacing.five,
  },
  answer: {
    fontSize: 14,
    lineHeight: 21,
  },
});
