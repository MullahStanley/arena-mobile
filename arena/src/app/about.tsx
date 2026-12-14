import Head from 'expo-router/head';

import { ScreenShell } from '@/components/screen-shell';
import { AboutSection } from '@/components/sections/about-section';

export default function AboutScreen() {
  return (
    <ScreenShell>
      <Head>
        <title>About Arena — Arena-gh₂ Green Energy Platform</title>
        <meta
          name="description"
          content="Learn how Arena powers Africa with clean solar and green hydrogen storage through the Arena-gh₂ platform."
        />
        <meta name="robots" content="index, follow" />
      </Head>
      <AboutSection mode="full" />
    </ScreenShell>
  );
}
