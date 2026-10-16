import { useEffect, useState } from 'react';
import { logo, navItems } from '../../data/siteContent';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const homePath = window.location.pathname === '/' ? '' : '/';

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 0);

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  return (
    <header className={isScrolled ? 'site-header is-scrolled' : 'site-header'}>
      <a className="brand" href={`${homePath}#section-renewable-protection-hero`} aria-label="Eco Energy Protect home">
        <img src={logo} alt="Eco Energy Protection Group" />
        <span>ECO ENERGY<br /><b>PROTECT</b></span>
      </a>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(([label, href]) => <a key={label} href={`${homePath}${href}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
    </header>
  );
}
