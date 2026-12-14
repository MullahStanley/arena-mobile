import type { SFSymbol } from 'sf-symbols-typescript';
import type { AndroidSymbol } from 'expo-symbols';

export const ARENA_GH2 = 'Arena-gh\u2082';

export interface AboutPillar {
  id: string;
  title: string;
  description: string;
  iosIcon: SFSymbol;
  androidIcon: AndroidSymbol;
}

export interface ImpactMetric {
  value: string;
  label: string;
}

export const ABOUT_CONTENT = {
  eyebrow: 'Green Energy for Africa',
  headline: `Powering Africa's clean future with ${ARENA_GH2}`,
  summary: `Arena is bringing clean, resilient green energy to homes, businesses, and communities across Africa using the ${ARENA_GH2} platform—combining solar generation with clean green hydrogen storage so clean electricity flows day and night.`,
  story: `Across Africa, abundant sunshine meets growing demand for dependable, affordable power. Arena bridges this gap with ${ARENA_GH2}, our green-hydrogen and solar microgrid system. By converting surplus solar energy into clean ${ARENA_GH2} reserves and distributing power through smart community grids, Arena eliminates diesel dependency, lowers energy costs, and turns everyday rooftops into clean power producers.`,
  metrics: [
    { value: '24/7', label: `Clean power via ${ARENA_GH2}` },
    { value: '100%', label: 'Solar & green hydrogen' },
    { value: '0g', label: 'Direct carbon emissions' },
    { value: '3 Hubs', label: 'East, West & South Africa' },
  ] satisfies ImpactMetric[],
  pillars: [
    {
      id: 'gh2-storage',
      title: `${ARENA_GH2} Clean Storage`,
      description: `Captures peak daytime solar energy and stores it cleanly as ${ARENA_GH2} so communities stay powered after sunset and through cloudy seasons.`,
      iosIcon: 'bolt.circle.fill',
      androidIcon: 'electric_bolt',
    },
    {
      id: 'africa-reach',
      title: 'Built for African Communities',
      description:
        'Engineered for rapid deployment across urban neighborhoods, peri-urban estates, clinics, farms, and off-grid towns across the continent.',
      iosIcon: 'globe.europe.africa.fill',
      androidIcon: 'eco',
    },
    {
      id: 'clean-exchange',
      title: 'Buy & Sell Green Units',
      description: `A transparent energy marketplace connecting households buying affordable electricity units with solar producers feeding clean power into ${ARENA_GH2}.`,
      iosIcon: 'leaf.fill',
      androidIcon: 'energy_savings_leaf',
    },
  ] satisfies AboutPillar[],
};

export type PricingTierId = 'basic' | 'seller' | 'premium' | 'platinum';

export interface PricingTier {
  id: PricingTierId;
  name: string;
  badge?: string;
  featured?: boolean;
  monthlyPrice: string;
  annualPrice: string;
  billingCycle: string;
  annualBillingCycle: string;
  summary: string;
  privileges: {
    buyUnits: boolean;
    sellPower: boolean;
    solarInstall: boolean;
    maintenance: boolean;
  };
  features: string[];
  ctaLabel: string;
  iosIcon: SFSymbol;
  androidIcon: AndroidSymbol;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    monthlyPrice: '$0 / mo',
    annualPrice: '$0 / mo',
    billingCycle: 'pay-as-you-go units ($0.12/kWh)',
    annualBillingCycle: 'annual member rate ($0.10/kWh)',
    summary: 'Basic privileges of buying electricity units cleanly on demand.',
    privileges: {
      buyUnits: true,
      sellPower: false,
      solarInstall: false,
      maintenance: false,
    },
    features: [
      `Buy clean ${ARENA_GH2} electricity units anytime`,
      'Instant mobile wallet top-ups & live meter balance',
      'Zero solar hardware or installation needed',
      'Transparent unit rates with real-time usage alerts',
    ],
    ctaLabel: 'Choose Basic',
    iosIcon: 'bolt.fill',
    androidIcon: 'bolt',
  },
  {
    id: 'seller',
    name: 'Seller',
    monthlyPrice: '$9 / mo',
    annualPrice: '$7.50 / mo',
    billingCycle: 'grid link · earn $0.09/kWh sold',
    annualBillingCycle: 'billed annually · earn $0.09/kWh sold',
    summary:
      'For those selling electricity with an existing solar panel or alt green energy source.',
    privileges: {
      buyUnits: false,
      sellPower: true,
      solarInstall: false,
      maintenance: false,
    },
    features: [
      'Connect your existing solar panels or green energy source',
      `Feed surplus electricity directly into the ${ARENA_GH2} grid`,
      'Automated smart-meter payout tracking per kWh sold',
      'Live generation & grid-export analytics dashboard',
    ],
    ctaLabel: 'Become a Seller',
    iosIcon: 'sun.max.fill',
    androidIcon: 'solar_power',
  },
  {
    id: 'premium',
    name: 'Premium',
    badge: 'Most Popular',
    featured: true,
    monthlyPrice: '$49 / mo',
    annualPrice: '$41 / mo',
    billingCycle: 'panel install + seller access',
    annualBillingCycle: 'annual install plan · save 16%',
    summary:
      'Get us to install the solar panels at your property and you get to be a seller.',
    privileges: {
      buyUnits: false,
      sellPower: true,
      solarInstall: true,
      maintenance: false,
    },
    features: [
      'End-to-end solar panel supply & certified Arena installation',
      `Direct ${ARENA_GH2} smart-grid connection included`,
      'Full Seller privileges to earn from surplus electricity',
      'Site assessment, commissioning & grid certification',
    ],
    ctaLabel: 'Get Premium Install',
    iosIcon: 'star.fill',
    androidIcon: 'workspace_premium',
  },
  {
    id: 'platinum',
    name: 'Platinum',
    badge: 'All-Inclusive',
    monthlyPrice: '$79 / mo',
    annualPrice: '$67 / mo',
    billingCycle: 'sell, buy, install & care',
    annualBillingCycle: 'annual full-care · save 15%',
    summary:
      'For people who want to sell, buy and get a solar panel installed and maintained.',
    privileges: {
      buyUnits: true,
      sellPower: true,
      solarInstall: true,
      maintenance: true,
    },
    features: [
      'Full solar panel installation + proactive ongoing maintenance',
      'Sell surplus clean electricity to the Arena network',
      `Buy extra ${ARENA_GH2} units seamlessly during peak demand`,
      '24/7 health diagnostics, cleaning & priority technician support',
    ],
    ctaLabel: 'Go Platinum',
    iosIcon: 'shield.fill',
    androidIcon: 'verified',
  },
];

export interface EnergyProfile {
  id: string;
  label: string;
  kwhPerMonth: number;
  exportShare: number;
  description: string;
}

export const ENERGY_PROFILES: EnergyProfile[] = [
  {
    id: 'household',
    label: '150 kWh · Home',
    kwhPerMonth: 150,
    exportShare: 0.4,
    description: 'Apartment or small family home running lighting, refrigeration, and devices.',
  },
  {
    id: 'shop',
    label: '450 kWh · Home + Shop',
    kwhPerMonth: 450,
    exportShare: 0.55,
    description: 'Family residence, clinic, or neighborhood business with daytime solar surplus.',
  },
  {
    id: 'estate',
    label: '1,000 kWh · Farm / Estate',
    kwhPerMonth: 1000,
    exportShare: 0.65,
    description: 'High-output solar rooftop or agricultural facility exporting power to the local grid.',
  },
];

export interface PricingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PRICING_FAQS: PricingFaqItem[] = [
  {
    id: 'gh2-reliability',
    question: `How does ${ARENA_GH2} keep green power available at night?`,
    answer: `Surplus daytime solar power is stored cleanly in Arena's ${ARENA_GH2} green-hydrogen reserve and converted back into steady electricity whenever solar output dips or evening demand peaks.`,
  },
  {
    id: 'basic-vs-platinum',
    question: 'What is the difference between Basic, Seller, Premium, and Platinum?',
    answer:
      'Basic gives you privileges to buy clean electricity units with zero hardware. Seller lets you sell surplus electricity from an existing solar or green source. Premium includes Arena solar panel installation plus Seller privileges. Platinum combines everything: selling, buying extra units, panel installation, and full ongoing maintenance.',
  },
  {
    id: 'existing-panels',
    question: 'Can I join Seller with non-Arena solar panels or micro-hydro?',
    answer:
      'Yes. As long as your existing solar panel or alternative green energy inverter passes our quick safety inspection, our team connects a smart bidirectional meter so you can sell directly into the Arena-gh₂ network.',
  },
  {
    id: 'platinum-maintenance',
    question: 'What does Platinum panel maintenance cover?',
    answer:
      'Platinum covers scheduled panel cleaning, inverter diagnostics, battery and Arena-gh₂ interface health checks, and priority dispatch of certified Arena technicians whenever an alert triggers.',
  },
];

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  detail: string;
  iosIcon: SFSymbol;
  androidIcon: AndroidSymbol;
}

export interface RegionalHub {
  id: string;
  region: string;
  city: string;
  address: string;
}

export const CONTACTS_CONTENT = {
  eyebrow: 'Connect With Arena',
  headline: `Bring ${ARENA_GH2} clean energy to your home or site`,
  summary:
    'Whether you want to buy clean electricity units, connect existing green generation, or schedule an Arena solar installation across Africa, our regional energy teams are ready to help.',
  channels: [
    {
      id: 'email',
      label: 'Email Support',
      value: 'hello@arena-gh2.africa',
      detail: 'Plans, installations & grid onboarding',
      iosIcon: 'envelope.fill',
      androidIcon: 'mail',
    },
    {
      id: 'phone',
      label: 'Energy Desk',
      value: '+254 700 442 000',
      detail: 'Mon–Sat, 07:00 – 20:00 EAT',
      iosIcon: 'phone.fill',
      androidIcon: 'call',
    },
    {
      id: 'support',
      label: 'Technical Care',
      value: 'gridcare@arena-gh2.africa',
      detail: `24/7 Platinum & ${ARENA_GH2} monitoring`,
      iosIcon: 'bolt.circle.fill',
      androidIcon: 'contact_support',
    },
  ] satisfies ContactChannel[],
  hubs: [
    {
      id: 'nairobi',
      region: 'East Africa Hub',
      city: 'Nairobi, Kenya',
      address: 'Greenway Innovation Park, Westlands',
    },
    {
      id: 'lagos',
      region: 'West Africa Hub',
      city: 'Lagos, Nigeria',
      address: 'Victoria Island CleanTech Corridor',
    },
    {
      id: 'johannesburg',
      region: 'Southern Africa Hub',
      city: 'Johannesburg, South Africa',
      address: 'Rosebank Renewable District',
    },
  ] satisfies RegionalHub[],
};
