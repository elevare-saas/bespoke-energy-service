export type IconName =
  | 'arrows'
  | 'battery'
  | 'bolt'
  | 'chart'
  | 'check'
  | 'clock'
  | 'shield'
  | 'solar'
  | 'sun';

export type NavItem = readonly [label: string, href: string];

export interface FeatureCardContent {
  icon: IconName;
  title: string;
  text: string;
  backgroundImage?: string;
  link?: string;
  href?: string;
}
