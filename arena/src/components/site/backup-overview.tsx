import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { BACKUP_TIERS, HOME_EQUIPMENT } from '@/lib/system-model';

export function BackupOverview() {
  const theme = useTheme();

  return (
    <View style={[styles.section, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
      <View style={styles.header}>
        <ThemedText type="eyebrow">Dedicated backup, alongside KPLC</ThemedText>
        <ThemedText type="display" style={{ color: theme.text }}>
          Three devices. Every participating home.
        </ThemedText>
      </View>

      {/* 3-item Equipment Grid */}
      <View style={[styles.grid, { borderColor: theme.border }]}>
        {HOME_EQUIPMENT.map((item, idx) => (
          <View
            key={item.title}
            style={[
              styles.card,
              { backgroundColor: theme.card },
              idx > 0 && { borderTopWidth: 1, borderTopColor: theme.border },
            ]}>
            <ThemedText style={[styles.num, { color: theme.accent }]}>
              {`0${idx + 1}`}
            </ThemedText>
            <ThemedText type="displaySm" style={{ color: theme.text }}>
              {item.title}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {item.text}
            </ThemedText>
          </View>
        ))}
      </View>

      {/* 2-col split: Critical loads vs KPLC */}
      <View style={styles.splitRow}>
        <View style={[styles.splitCard, { backgroundColor: theme.ink, borderColor: theme.ink }]}>
          <ThemedText style={[styles.splitEyebrow, { color: theme.primary }]}>
            ARENA CRITICAL-LOAD BACKUP
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.inkForeground }}>
            Dedicated circuit for lighting, Wi-Fi, fridge, TV, security and home office.
          </ThemedText>
        </View>
        <View style={[styles.splitCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <ThemedText style={[styles.splitEyebrow, { color: theme.accent }]}>
            YOUR KPLC METER STAYS
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Heavy appliances (instant showers, ovens) remain on your KPLC meter, with zero back-feed.
          </ThemedText>
        </View>
      </View>

      {/* Automatic 3-tier failover */}
      <View style={styles.failoverBlock}>
        <ThemedText type="eyebrow">Automatic 3-tier failover</ThemedText>
        <View style={[styles.failoverList, { borderColor: theme.border }]}>
          {BACKUP_TIERS.map((tier, idx) => (
            <View
              key={tier.title}
              style={[
                styles.failoverRow,
                { backgroundColor: theme.card },
                idx > 0 && { borderTopWidth: 1, borderTopColor: theme.border },
              ]}>
              <View style={[styles.tierBadge, { backgroundColor: theme.primary }]}>
                <ThemedText style={[styles.tierBadgeText, { color: theme.primaryForeground }]}>
                  {`0${idx + 1}`}
                </ThemedText>
              </View>
              <View style={styles.tierTextWrap}>
                <ThemedText type="displaySm" style={{ color: theme.text }}>
                  {tier.title}
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  {tier.text}
                </ThemedText>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    borderTopWidth: 1,
    gap: 20,
  },
  header: {
    gap: 8,
  },
  grid: {
    borderWidth: 1,
  },
  card: {
    padding: 18,
    gap: 6,
  },
  num: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  splitRow: {
    gap: 12,
  },
  splitCard: {
    borderWidth: 1,
    padding: 18,
    gap: 6,
  },
  splitEyebrow: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.6,
  },
  failoverBlock: {
    gap: 12,
  },
  failoverList: {
    borderWidth: 1,
  },
  failoverRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
    padding: 16,
  },
  tierBadge: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierBadgeText: {
    fontFamily: Fonts.monoSemi,
    fontSize: 12,
  },
  tierTextWrap: {
    flex: 1,
    gap: 4,
  },
});
