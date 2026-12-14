import * as Haptics from 'expo-haptics';
import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { estimateSavings, OWNERSHIP_YEARS, UPFRONT_COST } from '@/lib/savings';

const MIN_BILL = 3000;
const MAX_BILL = 60000;
const STEP = 500;
const PRESETS = [10000, 15000, 20000, 35000];

function formatKes(value: number) {
  return `KES ${value.toLocaleString('en-KE')}`;
}

export function SavingsCalculator() {
  const theme = useTheme();
  const [bill, setBill] = useState<number>(15000);
  const [billText, setBillText] = useState<string>('15000');
  const [trackWidth, setTrackWidth] = useState<number>(280);

  const ratio = useSharedValue((15000 - MIN_BILL) / (MAX_BILL - MIN_BILL));
  const lastStepValue = useSharedValue(15000);

  const updateBillFromValue = useCallback(
    (next: number, haptic = false) => {
      const clamped = Math.max(0, Math.round(next));
      setBill(clamped);
      setBillText(String(clamped));
      const sliderRatio = Math.min(1, Math.max(0, (clamped - MIN_BILL) / (MAX_BILL - MIN_BILL)));
      ratio.set(sliderRatio);
      if (haptic && process.env.EXPO_OS !== 'web') {
        Haptics.selectionAsync().catch(() => {});
      }
    },
    [ratio]
  );

  const handleTrackLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setTrackWidth(w);
  };

  const commitSliderX = useCallback(
    (x: number) => {
      const w = trackWidth || 1;
      const r = Math.min(1, Math.max(0, x / w));
      const raw = MIN_BILL + r * (MAX_BILL - MIN_BILL);
      const snapped = Math.round(raw / STEP) * STEP;
      updateBillFromValue(snapped, snapped !== lastStepValue.get());
      lastStepValue.set(snapped);
    },
    [lastStepValue, trackWidth, updateBillFromValue]
  );

  const panGesture = Gesture.Pan()
    .onBegin((e) => {
      const r = Math.min(1, Math.max(0, e.x / (trackWidth || 1)));
      ratio.set(r);
      runOnJS(commitSliderX)(e.x);
    })
    .onUpdate((e) => {
      const r = Math.min(1, Math.max(0, e.x / (trackWidth || 1)));
      ratio.set(r);
      runOnJS(commitSliderX)(e.x);
    });

  const tapGesture = Gesture.Tap().onEnd((e) => {
    const r = Math.min(1, Math.max(0, e.x / (trackWidth || 1)));
    ratio.set(r);
    runOnJS(commitSliderX)(e.x);
  });

  const gesture = Gesture.Race(panGesture, tapGesture);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${Math.round(ratio.value * 1000) / 10}%`,
  }));

  const thumbStyle = useAnimatedStyle(() => ({
    left: `${Math.round(ratio.value * 1000) / 10}%`,
  }));

  const { monthly, yearly, monthlyLeasePayment } = estimateSavings(bill);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.borderStrong,
          shadowColor: theme.ink,
        },
      ]}>
      <View style={styles.headerRow}>
        <ThemedText type="eyebrow">Baseline KPLC bill</ThemedText>
        <ThemedText style={[styles.monoHint, { color: theme.textSecondary }]}>
          KES / MONTH
        </ThemedText>
      </View>

      <View style={[styles.inputWrap, { borderColor: theme.border, backgroundColor: theme.background }]}>
        <ThemedText style={[styles.currencyTag, { color: theme.textSecondary }]}>KES</ThemedText>
        <TextInput
          value={billText}
          onChangeText={(txt) => {
            setBillText(txt);
            const parsed = Number(txt.replace(/[^0-9]/g, ''));
            if (Number.isFinite(parsed)) {
              setBill(parsed);
              ratio.set(
                Math.min(1, Math.max(0, (parsed - MIN_BILL) / (MAX_BILL - MIN_BILL)))
              );
            }
          }}
          keyboardType="numeric"
          accessibilityLabel="Monthly baseline KPLC bill in KES"
          style={[styles.input, { color: theme.text }]}
        />
      </View>

      <GestureDetector gesture={gesture}>
        <View style={styles.sliderTouch} onLayout={handleTrackLayout}>
          <View style={[styles.track, { backgroundColor: theme.secondary, borderColor: theme.border }]}>
            <Animated.View style={[styles.fill, { backgroundColor: theme.primary }, fillStyle]} />
          </View>
          <Animated.View
            style={[
              styles.thumb,
              { backgroundColor: theme.ink, borderColor: theme.primary },
              thumbStyle,
            ]}
          />
        </View>
      </GestureDetector>

      <View style={styles.rangeLabels}>
        <ThemedText style={[styles.monoHint, { color: theme.textSecondary }]}>KES 3,000</ThemedText>
        <ThemedText style={[styles.monoHint, { color: theme.textSecondary }]}>KES 60,000</ThemedText>
      </View>

      <View style={styles.presetsRow}>
        {PRESETS.map((preset) => {
          const active = bill === preset;
          return (
            <Pressable
              key={preset}
              onPress={() => updateBillFromValue(preset, true)}
              style={[
                styles.presetChip,
                {
                  borderColor: active ? theme.ink : theme.border,
                  backgroundColor: active ? theme.primary : theme.background,
                },
              ]}>
              <ThemedText
                style={[
                  styles.presetText,
                  { color: active ? theme.primaryForeground : theme.textSecondary },
                ]}>
                {`${preset / 1000}K`}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>

      <View style={[styles.metricsGrid, { borderTopColor: theme.border }]}>
        <View style={[styles.metricBox, { backgroundColor: theme.ink }]}>
          <ThemedText style={[styles.metricLabel, { color: theme.inkMuted }]}>
            ESTIMATED MONTHLY SYSTEM LEASE
          </ThemedText>
          <ThemedText style={[styles.metricValueLg, { color: theme.primary }]}>
            {formatKes(monthlyLeasePayment)}
          </ThemedText>
        </View>

        <View style={styles.twoColMetrics}>
          <View style={[styles.metricSubBox, { borderColor: theme.border, backgroundColor: theme.background }]}>
            <ThemedText style={[styles.metricLabel, { color: theme.textSecondary }]}>
              LEASE VS BASELINE / MO
            </ThemedText>
            <ThemedText style={[styles.metricValue, { color: theme.accent }]}>
              {`−${formatKes(monthly)}`}
            </ThemedText>
          </View>
          <View style={[styles.metricSubBox, { borderColor: theme.border, backgroundColor: theme.background }]}>
            <ThemedText style={[styles.metricLabel, { color: theme.textSecondary }]}>
              LEASE VS BASELINE / YR
            </ThemedText>
            <ThemedText style={[styles.metricValue, { color: theme.text }]}>
              {`−${formatKes(yearly)}`}
            </ThemedText>
          </View>
        </View>
      </View>

      <ThemedText style={[styles.disclaimer, { color: theme.textSecondary }]}>
        {`Indicative estimate (~29% below baseline KPLC). KES ${UPFRONT_COST} upfront; up to ${OWNERSHIP_YEARS}-year lease-to-own term. Separate KPLC charges and lease credits apply per your agreement.`}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    padding: 20,
    gap: 14,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  monoHint: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.2,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 52,
    gap: 8,
  },
  currencyTag: {
    fontFamily: Fonts.monoSemi,
    fontSize: 12,
    letterSpacing: 1.2,
  },
  input: {
    flex: 1,
    fontFamily: Fonts.display,
    fontSize: 28,
    paddingVertical: 0,
  },
  sliderTouch: {
    height: 36,
    justifyContent: 'center',
    position: 'relative',
  },
  track: {
    height: 10,
    borderWidth: 1,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
  thumb: {
    position: 'absolute',
    width: 18,
    height: 26,
    marginLeft: -9,
    borderWidth: 2,
  },
  rangeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -6,
  },
  presetsRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  presetChip: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  presetText: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.2,
  },
  metricsGrid: {
    borderTopWidth: 1,
    paddingTop: 14,
    gap: 10,
  },
  metricBox: {
    padding: 16,
    gap: 4,
  },
  twoColMetrics: {
    flexDirection: 'row',
    gap: 10,
  },
  metricSubBox: {
    flex: 1,
    borderWidth: 1,
    padding: 12,
    gap: 4,
  },
  metricLabel: {
    fontFamily: Fonts.monoSemi,
    fontSize: 10,
    letterSpacing: 1.1,
  },
  metricValueLg: {
    fontFamily: Fonts.displayExtra,
    fontSize: 34,
    lineHeight: 36,
  },
  metricValue: {
    fontFamily: Fonts.display,
    fontSize: 22,
    lineHeight: 24,
  },
  disclaimer: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    lineHeight: 17,
  },
});
