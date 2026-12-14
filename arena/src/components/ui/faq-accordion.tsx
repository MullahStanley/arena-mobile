import * as Haptics from 'expo-haptics';
import { SymbolView } from 'expo-symbols';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Faq } from '@/lib/site-content';

export interface FaqAccordionProps {
  items: Faq[];
  startIndex?: number;
}

export function FaqAccordion({ items, startIndex = 0 }: FaqAccordionProps) {
  const theme = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    if (process.env.EXPO_OS !== 'web') {
      Haptics.selectionAsync().catch(() => {});
    }
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <View style={[styles.container, { borderColor: theme.borderStrong, backgroundColor: theme.card }]}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const numberLabel = String(startIndex + idx + 1).padStart(2, '0');
        return (
          <View
            key={`${numberLabel}-${item.q}`}
            style={[
              styles.row,
              idx > 0 && { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <Pressable
              onPress={() => toggle(idx)}
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              style={({ pressed }) => [
                styles.trigger,
                pressed && { backgroundColor: theme.secondary },
              ]}>
              <ThemedText style={[styles.indexText, { color: theme.accent }]}>
                {numberLabel}
              </ThemedText>
              <ThemedText style={[styles.question, { color: theme.text }]}>
                {item.q}
              </ThemedText>
              <SymbolView
                name={{
                  ios: isOpen ? 'minus' : 'plus',
                  android: isOpen ? 'remove' : 'add',
                  web: isOpen ? 'remove' : 'add',
                }}
                size={18}
                tintColor={theme.text}
              />
            </Pressable>
            {isOpen && (
              <View style={styles.answerWrap}>
                <ThemedText style={[styles.answer, { color: theme.textSecondary }]}>
                  {item.a}
                </ThemedText>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
  },
  row: {
    overflow: 'hidden',
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  indexText: {
    fontFamily: Fonts.monoSemi,
    fontSize: 12,
    letterSpacing: 1,
    minWidth: 22,
  },
  question: {
    flex: 1,
    fontFamily: Fonts.display,
    fontSize: 20,
    lineHeight: 22,
    textTransform: 'uppercase',
  },
  answerWrap: {
    paddingLeft: 50,
    paddingRight: 18,
    paddingBottom: 18,
  },
  answer: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    lineHeight: 22,
  },
});
