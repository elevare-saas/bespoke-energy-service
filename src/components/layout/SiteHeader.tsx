import { useState } from 'react';
import { logo, navItems } from '../../data/siteContent';

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#section-renewable-protection-hero" aria-label="Eco Energy Protect home">
        <img src={logo} alt="Eco Energy Protection Group" />
        <span>ECO ENERGY<br /><b>PROTECT</b></span>
      </a>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#section-ILoNgoM2mI">Run Protection Check</a>
    </header>
  );
}
