/** Shared factual equipment and backup rules; rebates are agreement-specific. */
export const SYSTEM_MODEL = {
  homeEquipment: ['lithium-battery', 'hybrid-inverter', 'energy-router'],
  criticalLoads: ['lighting', 'wifi', 'fridge', 'tv', 'security', 'home-office'],
  kplcLoads: ['instant-shower', 'oven'],
  failover: ['local-battery-solar', 'shared-hvdc', 'kplc-standby-bypass'],
  solarLocations: ['viable-rooftop', 'carport'],
  solarRequiredAtEveryHome: false,
  kplcMeterRetained: true,
  kplcBackFeed: false,
  leaseFeeBasis: 'fixed-monthly-system-lease',
  creditEligibility: ['solar-host', 'vacation-mode'],
  evCharging: {
    optional: true,
    residentsOnly: true,
    type: 'DC',
    access: 'RFID',
    account: 'monthly-lease',
  },
} as const;

const EQUIPMENT_DETAILS = {
  'lithium-battery': {
    title: 'Lithium battery',
    text: 'Dedicated storage in every participating home, including homes without solar panels.',
  },
  'hybrid-inverter': {
    title: 'Hybrid inverter',
    text: 'Supports your dedicated critical-load circuit and automatic backup switching.',
  },
  'energy-router': {
    title: 'ARENA Energy Router',
    text: 'Tracks system performance & coordinates sharing across the underground HVDC link.',
  },
} as const;

export const HOME_EQUIPMENT = SYSTEM_MODEL.homeEquipment.map((id) => EQUIPMENT_DETAILS[id]);

const TIER_DETAILS = {
  'local-battery-solar': {
    title: 'Local battery / solar',
    text: 'Your on-site battery supports critical home loads, with solar charging where available.',
  },
  'shared-hvdc': {
    title: 'Shared neighbourhood HVDC link',
    text: 'Available neighbourhood capacity supports your home through the shared underground DC backup link.',
  },
  'kplc-standby-bypass': {
    title: 'KPLC standby backup',
    text: 'Automatic standby bypass uses your existing KPLC connection when local and shared backup cannot meet the need. Zero back-feed to KPLC.',
  },
} as const;

export const BACKUP_TIERS = SYSTEM_MODEL.failover.map((id) => TIER_DETAILS[id]);

export const RESIDENT_BENEFITS = [
  {
    title: 'Solar host rebates',
    text: 'Host panels on a viable rooftop or carport and receive automatic monthly lease credits. Shared solar charges host and neighbouring home batteries.',
  },
  {
    title: 'Vacation Mode discounts',
    text: 'Activate Vacation Mode while away to make idle battery capacity available to neighbours. Receive automatic monthly lease rebates through your lease account.',
  },
  {
    title: 'Resident-only EV charging',
    text: 'Estates can include an optional central DC EV charger. Residents access it with an RFID card linked to their monthly lease account; it is not a public charging facility.',
  },
] as const;
