import { router } from 'expo-router';
import Head from 'expo-router/head';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/screen-shell';
import { CtaBand } from '@/components/site/cta-band';
import { PageHero } from '@/components/site/page-hero';
import { ThemedText } from '@/components/themed-text';
import { ArenaButton } from '@/components/ui/arena-button';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { FAQ_GROUPS, FAQS, type FaqGroup } from '@/lib/site-content';

export default function FaqScreen() {
  const theme = useTheme();
  const [selectedGroup, setSelectedGroup] = useState<'All' | FaqGroup>('All');

  const groupedSections = React.useMemo(() => {
    const groups = selectedGroup === 'All' ? FAQ_GROUPS : [selectedGroup];
    return groups.reduce<{ group: FaqGroup; items: typeof FAQS; startIdx: number }[]>(
      (acc, group) => {
        const items = FAQS.filter((f) => f.group === group);
        const prev = acc[acc.length - 1];
        const startIdx = prev ? prev.startIdx + prev.items.length : 0;
        return [...acc, { group, items, startIdx }];
      },
      []
    );
  }, [selectedGroup]);

  return (
    <ScreenShell>
      <Head>
        <title>FAQ — ARENA</title>
        <meta
          name="description"
          content="Answers about ARENA's Energy-as-a-Service equipment lease, 3-tier backup failover, Vacation Mode, and estate onboarding."
        />
      </Head>

      <PageHero
        eyebrow="FAQ"
        title="Questions, answered"
        intro="Everything homeowners and estate committees ask about cost, ownership, living on the mesh, and joining ARENA."
      />

      <View style={[styles.section, { backgroundColor: theme.background }]}>
        {/* Group Filter Chips */}
        <View style={styles.filterRow}>
          {(['All', ...FAQ_GROUPS] as const).map((group) => {
            const active = selectedGroup === group;
            return (
              <Pressable
                key={group}
                onPress={() => setSelectedGroup(group)}
                style={[
                  styles.filterChip,
                  {
                    borderColor: active ? theme.ink : theme.border,
                    backgroundColor: active ? theme.primary : theme.card,
                  },
                ]}>
                <ThemedText
                  style={[
                    styles.filterText,
                    { color: active ? theme.primaryForeground : theme.textSecondary },
                  ]}>
                  {group}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>

        {/* Grouped Accordions */}
        {groupedSections.map(({ group, items, startIdx }) => (
          <View key={group} style={styles.groupBlock}>
            <View style={styles.groupHeader}>
              <ThemedText type="eyebrow">{group}</ThemedText>
              <ThemedText style={[styles.countBadge, { color: theme.textSecondary }]}>
                {`${items.length} QUESTIONS`}
              </ThemedText>
            </View>
            <FaqAccordion items={items} startIndex={startIdx} />
          </View>
        ))}

        {/* Still stuck? box */}
        <View style={[styles.stuckBox, { backgroundColor: theme.secondary, borderColor: theme.ink }]}>
          <ThemedText type="displaySm" style={{ color: theme.text }}>
            Still stuck?
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            Talk directly with our team about your estate, critical loads, or lease terms.
          </ThemedText>
          <ArenaButton
            label="Contact ARENA"
            variant="ink"
            size="md"
            onPress={() => router.push('/contacts')}
          />
        </View>
      </View>

      <CtaBand />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 28,
    gap: 24,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterChip: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  filterText: {
    fontFamily: Fonts.monoSemi,
    fontSize: 11,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  groupBlock: {
    gap: 10,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countBadge: {
    fontFamily: Fonts.mono,
    fontSize: 10,
    letterSpacing: 1.2,
  },
  stuckBox: {
    borderWidth: 1,
    padding: 20,
    gap: 10,
  },
});
