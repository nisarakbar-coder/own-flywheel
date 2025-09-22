export type NodeType = 'role' | 'metric';

export interface LabelCfg {
  id: string;
  type: NodeType; // role = big pill, metric = small dot label
  text: string;
  subtext?: string;
  angleDeg: number; // position around the circle (0° at 3 o'clock, counter-clockwise)
  radiusOffset?: number; // +/- px from main radius
  tooltip?: string;
  icon?: string;
}

export interface ArrowLabel {
  from: string;
  to: string;
  text: string;
  angleDeg: number;
}

export const LABELS: LabelCfg[] = [
  { 
    id: 'citizens', 
    type: 'role', 
    text: 'FIRST CITIZENS', 
    subtext: 'Mass Adoption',
    angleDeg: 90, 
    tooltip: '544,000+ users migrate into OWN. $OWN gives fee discounts, savings, and access to RWAs.',
    icon: '👥'
  },
  { 
    id: 'economy', 
    type: 'role', 
    text: 'ECONOMIC ENGINE', 
    subtext: 'Demand & Buybacks',
    angleDeg: 162, 
    tooltip: 'Every transaction → fee revenue. 50–70% of fees go into buybacks, burns & staking rewards.',
    icon: '💰'
  },
  { 
    id: 'builders', 
    type: 'role', 
    text: 'BUILDERS RISE', 
    subtext: 'Ecosystem Growth',
    angleDeg: 234, 
    tooltip: 'SDKs + Grants attract builders. dApps, wallets, RWA marketplaces power adoption.',
    icon: '💻'
  },
  { 
    id: 'institutions', 
    type: 'role', 
    text: 'INSTITUTIONS & ASSETS', 
    subtext: 'Scale & Credibility',
    angleDeg: 306, 
    tooltip: 'Institutions tokenize real-world assets. Real estate, bonds, sovereign assets onboarded.',
    icon: '🏛️'
  },
  { 
    id: 'governance', 
    type: 'role', 
    text: 'GOVERNANCE & COMMUNITY', 
    subtext: 'Trust & Retention',
    angleDeg: 18, 
    tooltip: '$OWN = Your Voice. Hybrid governance + treasury for public goods.',
    icon: '🤝'
  }
];

export const ARROW_LABELS = [
  { from: 'citizens', to: 'economy', text: 'More users = more activity', angleDeg: 126 },
  { from: 'economy', to: 'builders', text: 'Deflation drives value', angleDeg: 198 },
  { from: 'builders', to: 'institutions', text: 'More apps = more adoption', angleDeg: 270 },
  { from: 'institutions', to: 'governance', text: 'Prestige assets = credibility', angleDeg: 342 },
  { from: 'governance', to: 'citizens', text: 'Trust = stronger citizens', angleDeg: 54 }
];

export const COLORS = {
  bg: '#0a0a0a', // Dark background for futuristic look
  primary: '#3b82f6', // Blue
  secondary: '#fbbf24', // Gold
  accent: '#ffffff', // White
  text: '#ffffff',
  dot: '#fbbf24',
  ring: 'rgba(59, 130, 246, 0.1)',
  glow: 'rgba(59, 130, 246, 0.3)',
} as const;
