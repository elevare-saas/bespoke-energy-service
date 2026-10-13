import type { ReactNode } from 'react';
import type { IconName } from '../../types/siteContent';

const iconPaths: Record<IconName, ReactNode> = {
  shield: <><path d="M12 3 20 6v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
  chart: <><path d="M4 19V5" /><path d="M4 19h16" /><path d="m7 14 4-5 3 3 5-7" /></>,
  battery: <><rect x="3" y="7" width="17" height="11" rx="2" /><path d="M22 10v5M7 11v3M11 11v3M15 11v3" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  solar: <><rect x="3" y="4" width="18" height="15" rx="1" /><path d="M3 10h18M9 4l-1 15m8-15 1 15M7 22h10" /></>,
  arrows: <><path d="M12 3v18m0-18 5 5m-5-5L7 8m5 13 5-5m-5 5-5-5" /></>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
  check: <path d="m5 12 4 4L19 6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
};

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  );
}
