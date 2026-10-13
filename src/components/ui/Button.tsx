import type { ReactNode } from 'react';

export function Button({ children, href = '#section-ILoNgoM2mI', secondary = false }: { children: ReactNode; href?: string; secondary?: boolean }) {
  return (
    <a className={`button ${secondary ? 'button-secondary' : ''}`} href={href}>
      {children}
      <span aria-hidden="true" className="button-arrow">→</span>
    </a>
  );
}
