export const CONTACT = {
  email: 'Energy@arenagh2.com',
  phone: '+254 703 697 928',
  person: 'Wilson Ngunjiri',
  location: 'Kasarani, Nairobi, Kenya',
};

export const WHATSAPP_URL = `https://wa.me/${CONTACT.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
  'Hello ARENA, I would like to discuss a shared backup system for our estate.'
)}`;

export const NEWSLETTER_REMOVAL_URL = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
  'Unsubscribe from ARENA newsletter'
)}&body=${encodeURIComponent(
  'Hello ARENA, please remove this email address from your newsletter list.\n\nMy subscribed email address: '
)}`;

export const SOCIALS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/arenagh2/' },
  { name: 'Twitter', href: '' },
  { name: 'YouTube', href: '' },
  { name: 'Instagram', href: '' },
] as const;

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initialsTone: 'lime' | 'ink';
}

export const TEAM: TeamMember[] = [
  {
    name: 'Wilson Ngunjiri',
    role: 'Founder & CEO',
    bio: "Leads ARENA's vision of bringing maintained, lease-to-own shared backup systems and energy sharing to urban gated communities across Africa.",
    initialsTone: 'lime',
  },
  {
    name: 'Mullah Kimani',
    role: 'Co-founder & CTO',
    bio: 'Heads the engineering behind the ARENA energy router — the hardware and software that coordinates every home on the mesh.',
    initialsTone: 'lime',
  },
  {
    name: 'Ceceliah Kamau',
    role: 'Business Developer',
    bio: 'Partners with estate developers, management committees and residents to bring communities onto the ARENA shared backup network.',
    initialsTone: 'lime',
  },
];

export const ADVISORS: TeamMember[] = [
  {
    name: 'Eugene Obiero',
    role: 'Green Finance Expert',
    bio: 'Advises on financing structures that make zero-upfront, lease-to-own solar systems possible for homeowners.',
    initialsTone: 'ink',
  },
  {
    name: 'Wilson Ngunjiri',
    role: 'Energy Assets',
    bio: "Guides how ARENA's solar assets are planned, managed and handed over to homeowners.",
    initialsTone: 'ink',
  },
];

export function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export type FaqGroup = 'Cost & ownership' | 'Living on the mesh' | 'Joining your estate';

export interface Faq {
  group: FaqGroup;
  q: string;
  a: string;
  featured?: boolean;
}

export const FAQS: Faq[] = [
  {
    group: 'Cost & ownership',
    q: "What is ARENA's Energy-as-a-Service model?",
    a: 'ARENA builds and maintains a parallel hybrid shared backup network under an equipment lease / lease-to-own agreement. Every participating home gets a lithium battery, hybrid inverter and Energy Router for critical loads. Your existing KPLC meter stays in place. You pay a fixed monthly system lease fee and own the on-site hardware at the end of the agreed term.',
    featured: true,
  },
  {
    group: 'Cost & ownership',
    q: 'How much does it cost to join?',
    a: 'Zero upfront cost. ARENA builds and maintains the equipment, and you pay a fixed monthly system lease fee under your lease-to-own agreement.',
    featured: true,
  },
  {
    group: 'Cost & ownership',
    q: 'How does my lease payment compare with my KPLC bill?',
    a: 'The fixed monthly system lease fee is approximately 29% lower than your baseline KPLC bill. A KES 20,000 baseline gives an indicative KES 14,200 monthly lease fee before any lease credits. Your KPLC account remains separate for heavy appliances and standby bypass; this comparison is not a promise that combined lease and KPLC spending falls by 29%. Your agreement confirms the baseline and lease terms.',
    featured: true,
  },
  {
    group: 'Cost & ownership',
    q: 'When does the equipment become mine?',
    a: "After the agreed lease-to-own term of up to nine years, ownership of your home's on-site hardware transfers to you. ARENA builds and maintains that equipment throughout the lease term.",
    featured: true,
  },
  {
    group: 'Cost & ownership',
    q: 'Is my monthly system lease fee fixed?',
    a: 'Yes. You pay a fixed monthly equipment lease fee under your agreement. Solar host rebates and Vacation Mode discounts are applied as automatic monthly lease credits where applicable. The agreement confirms the fee and rebate arrangements.',
  },
  {
    group: 'Cost & ownership',
    q: 'What happens if I move before the lease ends?',
    a: 'Contact ARENA before a change of homeowner so we can review the equipment lease agreement and explain the applicable transfer arrangements. Any transfer is handled according to your agreement.',
  },
  {
    group: 'Cost & ownership',
    q: 'How do solar host rebates work?',
    a: 'Residents who host solar panels on viable rooftops or carports receive automatic monthly lease credits. The panels charge host batteries and neighbouring home batteries through the shared underground DC link. Host rebates reduce the system lease fee; the applicable amount is confirmed in your agreement.',
  },
  {
    group: 'Cost & ownership',
    q: 'What is Vacation Mode?',
    a: 'When you are away, activate Vacation Mode to allow neighbours to utilise idle capacity in your dedicated battery. The Energy Router coordinates capacity balancing, and you receive automatic monthly lease rebates / Vacation Mode discounts through your lease account. Your agreement confirms the discount arrangements.',
    featured: true,
  },
  {
    group: 'Living on the mesh',
    q: 'What equipment is installed in every participating home?',
    a: 'Every participating home receives a dedicated lithium battery, hybrid inverter and ARENA Energy Router installed on-site. Panels are placed only on viable rooftops and carports, so a home does not need its own panels to participate in the shared backup network.',
  },
  {
    group: 'Living on the mesh',
    q: 'Which appliances use the ARENA backup system?',
    a: 'ARENA supports a dedicated circuit for critical loads: lighting, Wi-Fi, fridge, TV, security and home office. Heavy appliances such as instant showers and ovens remain on your existing KPLC meter. The system is a parallel hybrid backup network, not an off-grid replacement for KPLC.',
    featured: true,
  },
  {
    group: 'Living on the mesh',
    q: 'How does automatic backup failover work?',
    a: 'The automatic priority is (1) local battery / solar, (2) the shared neighbourhood HVDC backup link, and (3) KPLC standby backup through an automatic bypass. Your critical-load circuit can use KPLC standby when local and shared backup cannot meet the need. There is zero back-feed to KPLC.',
    featured: true,
  },
  {
    group: 'Living on the mesh',
    q: 'Does every home need solar panels?',
    a: 'No. Every participating home has its own battery, hybrid inverter and Energy Router, while panels are installed selectively on viable rooftops and carports. Shared solar charges both host batteries and neighbouring home batteries via the shared underground DC link.',
  },
  {
    group: 'Living on the mesh',
    q: 'Do I keep my KPLC meter?',
    a: 'Yes. Keep your existing Kenya Power (KPLC) meter for heavy appliances such as instant showers and ovens, and for KPLC standby backup through the automatic bypass. ARENA operates alongside KPLC with zero back-feed. Your KPLC account remains separate from your ARENA system lease.',
  },
  {
    group: 'Living on the mesh',
    q: 'How does the Energy Router help neighbours share?',
    a: 'The ARENA Energy Router tracks system performance & coordinates sharing. Its algorithms manage available solar and battery capacity across the shared underground HVDC link, supporting surplus sharing and capacity balancing between participating homes.',
  },
  {
    group: 'Living on the mesh',
    q: 'Who maintains the equipment?',
    a: 'ARENA builds and maintains the system throughout the equipment lease term. The Energy Router tracks system performance to support monitoring and maintenance. Your agreement sets out the service and maintenance arrangements.',
  },
  {
    group: 'Living on the mesh',
    q: 'Can our estate include EV charging?',
    a: 'Yes. An estate can include an optional central, resident-only DC EV charger. Residents access it using an RFID card linked to their monthly lease account. This is a resident amenity, not a public charging facility; your estate agreement confirms the arrangements.',
  },
  {
    group: 'Joining your estate',
    q: 'Which communities can join?',
    a: 'Urban gated communities. ARENA works with management committees, estate developers and residents’ associations. A site survey assesses critical home loads, existing KPLC connections, viable rooftops and carports, and routes for the shared underground DC link.',
  },
  {
    group: 'Joining your estate',
    q: 'Can one house join on its own?',
    a: "Our focus is urban gated communities, where dedicated home systems connect to a shared backup network. Send us your home's and estate's details so we can assess the site and discuss equipment lease options with you and your management committee.",
  },
  {
    group: 'Joining your estate',
    q: 'How long does installation take?',
    a: 'The timeline depends on your estate’s size and system design. After the site survey, ARENA confirms the proposed installation schedule, critical-load circuit arrangements and equipment lease terms before work begins.',
  },
];

export const FAQ_GROUPS: FaqGroup[] = ['Cost & ownership', 'Living on the mesh', 'Joining your estate'];

export const HOME_PILLARS = [
  {
    title: 'Shared backup network',
    text: 'Dedicated battery, inverter and Energy Router in every home, linked underground.',
    route: '/how-it-works' as const,
  },
  {
    title: 'Energy router',
    text: 'Automatic 3-tier failover and neighbour-to-neighbour capacity balancing.',
    route: '/energy-router' as const,
  },
  {
    title: 'Lease to own',
    text: 'KES 0 upfront, fixed monthly lease, hardware ownership in up to 9 years.',
    route: '/how-it-works' as const,
  },
] as const;

export const HOME_STATS = [
  { value: '~29%', label: 'Indicative lease vs baseline KPLC' },
  { value: 'KES 0', label: 'Upfront hardware or install cost' },
  { value: '9 yrs', label: 'Max term until hardware is yours' },
] as const;

export const HOME_BENEFITS = [
  {
    title: 'Three-tier backup',
    text: 'Local battery / solar first, shared HVDC neighbourhood link second, and KPLC standby bypass third.',
  },
  {
    title: 'Fixed equipment lease',
    text: 'Predictable monthly equipment lease fee, with automatic credits for solar hosts and Vacation Mode.',
  },
  {
    title: 'Share with neighbours',
    text: 'Surplus solar and idle battery capacity flow across the underground DC link to homes that need it.',
  },
  {
    title: 'Own it in 9 years',
    text: 'After the agreed lease-to-own term of up to nine years, on-site hardware transfers to the homeowner.',
  },
  {
    title: 'Built & maintained',
    text: 'ARENA installs, monitors and maintains the system throughout your equipment lease term.',
  },
  {
    title: 'Built for estates',
    text: 'Designed for urban gated communities alongside existing KPLC meters, with zero back-feed.',
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Dedicated home hardware',
    text: 'Every participating home receives a lithium battery, hybrid inverter and ARENA Energy Router wired to a dedicated critical-load circuit (lighting, Wi-Fi, fridge, TV, security and home office).',
  },
  {
    num: '02',
    title: 'Selective solar',
    text: 'Solar panels are installed only on viable rooftops and carports across the estate — a home does not need its own panels to join the network.',
  },
  {
    num: '03',
    title: 'Shared underground DC link',
    text: 'A shared underground HVDC link connects participating homes so solar generation and idle battery storage can balance capacity across the estate.',
  },
  {
    num: '04',
    title: 'KPLC stays alongside',
    text: 'Your existing KPLC meter stays in place for heavy appliances (instant showers, ovens) and serves as automatic standby bypass with zero back-feed.',
  },
] as const;

export const ROUTER_FEATURES = [
  {
    title: 'Automatic backup priority',
    text: 'Switches seamlessly between local battery/solar, the shared HVDC link, and KPLC standby bypass.',
  },
  {
    title: 'Neighbour-to-neighbour sharing',
    text: 'Coordinates surplus solar and battery capacity across participating homes on the estate.',
  },
  {
    title: 'System monitoring',
    text: 'Tracks battery health, load performance and sharing metrics to support ARENA maintenance.',
  },
  {
    title: 'Vacation Mode',
    text: 'Lets residents away from home share idle battery capacity in exchange for automatic lease rebates.',
  },
  {
    title: 'Resident RFID access',
    text: 'Links optional central DC EV charging to each resident’s monthly lease account via RFID.',
  },
  {
    title: 'Estate coordination',
    text: 'Balances capacity at the community level while preserving zero back-feed to KPLC.',
  },
] as const;
