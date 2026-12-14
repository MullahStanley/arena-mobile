import { NativeTabs } from 'expo-router/native-tabs';

import { useTheme } from '@/hooks/use-theme';

export default function AppTabs() {
  const theme = useTheme();

  return (
    <NativeTabs
      backgroundColor={theme.surface}
      indicatorColor={theme.primary}
      iconColor={{
        default: theme.textSecondary,
        selected: theme.ink,
      }}
      tintColor={theme.accent}
      labelStyle={{
        default: { color: theme.textSecondary },
        selected: { color: theme.text },
      }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md="home" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="how-it-works">
        <NativeTabs.Trigger.Label>How it works</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'bolt.circle', selected: 'bolt.circle.fill' }}
          md="electric_bolt"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="energy-router">
        <NativeTabs.Trigger.Label>Router</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'cpu', selected: 'cpu.fill' }} md="memory" />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="faq">
        <NativeTabs.Trigger.Label>FAQ</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'questionmark.circle', selected: 'questionmark.circle.fill' }}
          md="help"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="contacts">
        <NativeTabs.Trigger.Label>Contact</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'envelope', selected: 'envelope.fill' }}
          md="mail"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
