import Head from 'expo-router/head';

import { ScreenShell } from '@/components/screen-shell';
import { PricingSection } from '@/components/sections/pricing-section';

export default function PricingScreen() {
  return (
    <ScreenShell>
      <Head>
        <title>Pricing — Arena Green Energy Plans</title>
        <meta
          name="description"
          content="Compare Arena energy plans: Basic, Seller, Premium, and Platinum. Buy clean units, sell surplus power, get solar installed, or enjoy full care."
        />
        <meta name="robots" content="index, follow" />
      </Head>
      <PricingSection mode="full" />
    </ScreenShell>
  );
}
