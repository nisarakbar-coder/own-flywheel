export type NodeType = 'role' | 'metric';

export interface LabelCfg {
  id: string;
  type: NodeType; // role = big pill, metric = small dot label
  text: string;
  angleDeg: number; // position around the circle (0° at 3 o'clock, counter-clockwise)
  radiusOffset?: number; // +/- px from main radius
  tooltip?: string;
}

export const LABELS: LabelCfg[] = [
  { 
    id: 'citizens', 
    type: 'role', 
    text: 'THE FIRST CITIZENS', 
    angleDeg: 90, 
    tooltip: '544,000+ Fasset users migrate into OWN. They hold $OWN for fee discounts, savings, and RWA access.' 
  },
  { 
    id: 'economy', 
    type: 'role', 
    text: 'ECONOMIC ENGINE', 
    angleDeg: 162, 
    tooltip: 'Every transaction generates fees. 50-70% of net fees go to buybacks, burns, and staker rewards.' 
  },
  { 
    id: 'builders', 
    type: 'role', 
    text: 'BUILDERS & DEVELOPERS', 
    angleDeg: 234, 
    tooltip: 'Grants program + SDK attract developers. New dApps emerge: RWA marketplaces, DeFi protocols, wallets.' 
  },
  { 
    id: 'institutions', 
    type: 'role', 
    text: 'INSTITUTIONS & ASSETS', 
    angleDeg: 306, 
    tooltip: 'Institutions tokenize RWAs on OWN. Treasury grows through protocol revenues. Prestige assets attract global attention.' 
  },
  { 
    id: 'governance', 
    type: 'role', 
    text: 'GOVERNANCE & COMMUNITY', 
    angleDeg: 18, 
    tooltip: 'Citizens use $OWN for governance and staking. Community treasury funds public goods + ecosystem projects.' 
  },

  { 
    id: 'migration', 
    type: 'metric', 
    text: '544K+ USERS', 
    angleDeg: 72, 
    tooltip: 'Fasset users migrating to OWN Network' 
  },
  { 
    id: 'fees', 
    type: 'metric', 
    text: 'STRUCTURAL DEMAND', 
    angleDeg: 144, 
    tooltip: '50-70% of fees create buybacks & burns' 
  },
  { 
    id: 'grants', 
    type: 'metric', 
    text: 'GRANTS PROGRAM', 
    angleDeg: 216, 
    tooltip: 'Developer grants + SDK attract builders' 
  },
  { 
    id: 'rwa', 
    type: 'metric', 
    text: 'RWA TOKENIZATION', 
    angleDeg: 288, 
    tooltip: 'Real estate, bonds, credit on OWN' 
  },
  { 
    id: 'treasury', 
    type: 'metric', 
    text: 'COMMUNITY TREASURY', 
    angleDeg: 0, 
    tooltip: 'Funds public goods + ecosystem projects' 
  }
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
