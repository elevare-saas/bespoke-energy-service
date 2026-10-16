import type { FeatureCardContent, NavItem } from '../types/siteContent';

export const logo =
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/S0xfpENMhzLVIxkBqv1A/media/6aa6490f49f830e49bf671ee.png';
export const heroImage =
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_900/u_https://storage.googleapis.com/funnel-ai-production/image-generation/S0xfpENMhzLVIxkBqv1A/aae024f8-4f63-4f73-b2a6-d735d784b724.png';
export const surgeImage =
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/funnel-ai-production/image-generation/S0xfpENMhzLVIxkBqv1A/46b5879b-0584-45bd-a37c-818953b9b566.png';
export const boardImage =
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/funnel-ai-production/image-generation/S0xfpENMhzLVIxkBqv1A/01150248-9d88-4af1-bdfd-4394ff1f2a17.png';
export const surgeControlImage =
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/funnel-ai-production/image-generation/S0xfpENMhzLVIxkBqv1A/f7699fdb-a097-48a4-915d-128525c92041.png';
export const inverterImage =
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/funnel-ai-production/image-generation/S0xfpENMhzLVIxkBqv1A/0e34768c-08e0-4de4-83bb-59b360ee691f.png';
export const engineerImage =
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/funnel-ai-production/image-generation/S0xfpENMhzLVIxkBqv1A/4ce00dce-427c-4009-b03b-d7aada46559f.png';
export const finalImage =
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_900/u_https://storage.googleapis.com/funnel-ai-production/image-generation/S0xfpENMhzLVIxkBqv1A/cd07ee55-1005-4fa3-b4de-9787b03ccd0a.png';
export const detailsImage =
  'https://images.leadconnectorhq.com/image/f_webp/q_80/r_900/u_https://storage.googleapis.com/funnel-ai-production/image-generation/S0xfpENMhzLVIxkBqv1A/67af615a-65d0-4179-8326-6716741a756f.png';

export const navItems: readonly NavItem[] = [
  ['Home', '#section-renewable-protection-hero'],
  ['Check My System', '#section-ILoNgoM2mI'],
  ['Solutions', '#section-protection-services-grid'],
  ['How It Works', '#section-energy-protection-journey'],
  ['Existing Solar Owners', '#section-solar-system-evolution'],
  ['Results', '#section-system-benefit-results'],
  ['About', '#section-why-eco-energy-protection'],
];

export const serviceCards: FeatureCardContent[] = [
  {
    icon: 'shield',
    title: 'Maintenance & Protection Services',
    text: 'Robust component protection to effectively manage grid fluctuations and enhance system durability.',
    backgroundImage: engineerImage,
  },
  {
    icon: 'chart',
    title: 'Monitoring & Energy Reporting',
    text: 'Live telemetry and comprehensive reports on system health, string performance, and inverter status.',
    backgroundImage: inverterImage,
  },
  {
    icon: 'battery',
    title: 'Storage & Battery Solutions',
    text: 'Advanced AC-coupled battery systems storing excess energy for evening use, while maintaining Feed-in Tariff compliance.',
    backgroundImage: boardImage,
  },
  {
    icon: 'sun',
    title: 'Optimisation & System Upgrades',
    text: 'Seamless EV charger integration, intelligent energy diverters, and adaptable micro-inverters to maximise your system’s efficiency.',
    backgroundImage: heroImage,
  },
];

export const diagnostics: FeatureCardContent[] = [
  {
    icon: 'chart',
    title: 'Inverter Performance Monitoring',
    text: 'Detects early inverter conversion losses, capacitor wear, and thermal limits often overlooked by standard meters for dependable energy output.',
  },
  {
    icon: 'solar',
    title: 'Optimal Solar Cell Efficiency',
    text: 'Monitors string resistance and diode faults to prevent hotspots and silicon damage, safeguarding energy self-use and maintaining system reliability.',
  },
  {
    icon: 'arrows',
    title: 'Accurate Grid Export Tracking',
    text: 'Identifies export meter desynchronization and phase drift to enhance your export income.',
  },
];

export const monitoringCards: FeatureCardContent[] = [
  {
    icon: 'bolt',
    title: 'Voltage Stability Monitoring',
    text: 'Monitors micro-transients and grid fluctuations to maintain system integrity and optimal performance.',
    link: 'Secure My System Now',
    href: '#section-surge-protection-tech',
  },
  {
    icon: 'battery',
    title: 'Battery Health Monitoring',
    text: 'Monitors battery cell condition and charge cycles to enhance self-consumption and extend lifespan.',
    link: 'Discover Battery Solutions',
    href: '#section-battery-storage-solutions',
  },
  {
    icon: 'chart',
    title: 'Inverter Performance Analysis',
    text: 'Evaluates thermal efficiency, MPPT tracking, and conversion losses to protect your Feed-in Tariff income and system reliability.',
    link: 'Review My Energy Usage',
    href: '#section-protection-services-grid',
  },
  {
    icon: 'sun',
    title: 'System Upgrades & Enhancements',
    text: 'Leverage cutting-edge systems, micro-inverters, and smart meters to optimise your energy management.',
    link: 'Explore Your Upgrade Solutions',
    href: '#section-solar-system-evolution',
  },
];

export const lifecycle = [
  {
    title: '1. Commissioning & Peak Performance',
    period: 'Year 0 – 3',
    text: 'Your solar system starts at full capacity with factory-sealed inverters and DC isolation, delivering strong Feed-in Tariff returns and maximized self-consumption.',
    metric: 'System Efficiency:',
    value: '99.2% Output',
  },
  {
    title: '2. Mid-Life Degradation & Dust Accumulation',
    period: 'Year 4 – 7',
    text: 'Environmental impacts cause micro-cracks and potential-induced degradation in panels, while inverter parts show early signs of wear. Ongoing monitoring is key to ensure system reliability.',
    metric: 'Annual Performance Drift:',
    value: '-0.8% / Year',
  },
  {
    title: '3. Critical 10-Year System Assessment',
    period: 'Year 8 – 12 (Critical)',
    text: 'As warranties expire, components age; seals degrade and connectors become vulnerable to hot-spot damage. Proactive monitoring identifies hidden faults that impact energy production.',
    metric: 'Inverter Failure Rate:',
    value: '68% After Year 10',
  },
  {
    title: '4. Thorough Energy System Evaluation',
    period: 'Health Check Phase',
    text: 'Skilled engineers perform thermal imaging, IV curve testing, and DC isolation audits to detect degradation and protect your energy output long term.',
    metric: 'Inspection Scope:',
    value: '24-Point Detailed Check',
  },
  {
    title: '5. System Safeguarding & Energy Optimization',
    period: '25+ Years Extended Durability',
    text: 'Incorporating hybrid storage, surge protection, and continuous monitoring maximizes self-use, protects your investment, and guarantees lasting clean energy returns.',
    metric: 'Energy Yield Increase:',
    value: '+25% Usable Power',
  },
];

export const faqItems = [
  {
    question: 'What if I’ve misplaced my original installation documents?',
    answer:
      'No problem. We don’t need your original contract. Using your property address and postcode, we confirm your system details via UK national registers and meter information.',
  },
  {
    question: 'Will I need to climb on the roof or check panels myself?',
    answer:
      'We assess your system remotely using satellite imagery and grid data, performing authorised on-site inspections of your inverter and consumer unit only if necessary.',
  },
  {
    question: 'How long does the initial system evaluation take?',
    answer:
      'Basic desktop diagnostics take just minutes once you provide essential details. A comprehensive health check by an engineer provides a full report within 24–48 hours.',
  },
  {
    question: 'What information will I need to get started today?',
    answer:
      'Your property address and estimated installation date or length of ownership. If you purchased your home with panels already installed, we will retrieve any missing information on your behalf.',
  },
];

export const steps = [
  ['01', 'Initial System Evaluation', 'Remote telemetry inspection and baseline evaluation for solar and Feed-in Tariff systems.'],
  ['02', 'Energy Performance Analysis', 'Inverter load analysis, system balance checks, surge risk evaluation, and self-use optimization.'],
  ['03', 'Installation & Compliance', 'Professional hardware installation to guarantee system reliability and uphold warranty conditions.'],
  ['04', 'Ongoing Monitoring & Support', 'Comprehensive system monitoring, performance reporting, and ongoing maintenance support.'],
];
