import { useLocalSearchParams } from 'expo-router';
import Head from 'expo-router/head';

import { ScreenShell } from '@/components/screen-shell';
import { ContactsSection } from '@/components/sections/contacts-section';

export default function ContactsScreen() {
  const { plan } = useLocalSearchParams<{ plan?: string }>();

  return (
    <ScreenShell>
      <Head>
        <title>Contact Arena — Green Energy Inquiries</title>
        <meta
          name="description"
          content="Contact Arena regional teams for clean electricity units, solar installation, and Arena-gh₂ grid onboarding across Africa."
        />
        <meta name="robots" content="index, follow" />
      </Head>
      <ContactsSection mode="full" initialPlan={plan} />
    </ScreenShell>
  );
}
