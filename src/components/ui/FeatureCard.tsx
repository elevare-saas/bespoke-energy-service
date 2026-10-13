import { Icon } from './Icon';
import type { FeatureCardContent } from '../../types/siteContent';

export function FeatureCard({ icon, title, text, link, href }: FeatureCardContent) {
  return (
    <article className="feature-card">
      <div className="icon-tile"><Icon name={icon} size={25} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
      {link && <a className="text-link" href={href}>{link}<span aria-hidden="true"> →</span></a>}
    </article>
  );
}
