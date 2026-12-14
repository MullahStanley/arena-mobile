import Head from 'expo-router/head';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { ScreenShell } from '@/components/screen-shell';
import { CtaBand } from '@/components/site/cta-band';
import { PageHero } from '@/components/site/page-hero';
import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ADVISORS, initials, TEAM, type TeamMember } from '@/lib/site-content';

function PersonCard({ member }: { member: TeamMember }) {
  const theme = useTheme();
  const isLime = member.initialsTone === 'lime';

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.borderStrong }]}>
      <View
        style={[
          styles.avatarBox,
          {
            backgroundColor: isLime ? theme.primary : theme.ink,
            borderColor: theme.ink,
          },
        ]}>
        <ThemedText
          style={[
            styles.initialsText,
            { color: isLime ? theme.primaryForeground : theme.inkForeground },
          ]}>
          {initials(member.name)}
        </ThemedText>
      </View>

      <View style={styles.cardBody}>
        <ThemedText style={[styles.roleText, { color: theme.accent }]}>
          {member.role}
        </ThemedText>
        <ThemedText type="displaySm" style={{ color: theme.text }}>
          {member.name}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {member.bio}
        </ThemedText>
      </View>
    </View>
  );
}

export default function AboutScreen() {
  const theme = useTheme();

  return (
    <ScreenShell>
      <Head>
        <title>About us — ARENA</title>
        <meta
          name="description"
          content="Meet the team and advisors at Africa Renewables Advancement Ltd building shared backup networks for urban gated communities."
        />
      </Head>

      <PageHero
        eyebrow="About us"
        title="Advancing renewables across Africa"
        intro="Africa Renewables Advancement Ltd (ARENA) builds and maintains shared backup networks for urban gated communities — combining dedicated home batteries, Energy Routers and selective solar under fixed lease-to-own agreements."
      />

      {/* Team */}
      <View style={[styles.section, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <ThemedText type="eyebrow">Our team</ThemedText>
          <ThemedText type="display" style={{ color: theme.text }}>
            The experts
          </ThemedText>
        </View>
        <View style={styles.cardsList}>
          {TEAM.map((member) => (
            <PersonCard key={`${member.name}-${member.role}`} member={member} />
          ))}
        </View>
      </View>

      {/* Advisory Board */}
      <View style={[styles.section, { backgroundColor: theme.secondary, borderTopWidth: 1, borderTopColor: theme.border }]}>
        <View style={styles.header}>
          <ThemedText type="eyebrow">Advisory board</ThemedText>
          <ThemedText type="display" style={{ color: theme.text }}>
            Guidance
          </ThemedText>
        </View>
        <View style={styles.cardsList}>
          {ADVISORS.map((member) => (
            <PersonCard key={`${member.name}-${member.role}`} member={member} />
          ))}
        </View>
      </View>

      <CtaBand />
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 20,
    paddingVertical: 32,
    gap: 18,
  },
  header: {
    gap: 6,
  },
  cardsList: {
    gap: 12,
  },
  card: {
    borderWidth: 1,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  avatarBox: {
    width: 56,
    height: 56,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    fontFamily: Fonts.displayExtra,
    fontSize: 22,
  },
  cardBody: {
    flex: 1,
    gap: 4,
  },
  roleText: {
    fontFamily: Fonts.monoSemi,
    fontSize: 10,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});
