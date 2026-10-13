import { Button } from '../ui/Button';
import { FeatureCard } from '../ui/FeatureCard';
import { Icon } from '../ui/Icon';
import { heroImage, serviceCards } from '../../data/siteContent';

export function HeroSection() {
  return (
    <section className="hero" id="section-renewable-protection-hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(5,11,21,.38), #050b15 98%), url("${heroImage}")` }}>
      <div className="hero-content">
        <span className="hero-pill">SECURE YOUR SOLAR ENERGY INVESTMENT</span>
        <h1>Secure Your Renewable<br className="desktop-break" /> Energy System.<br className="desktop-break" /> Guarantee<br className="desktop-break" /> <span>Reliability &amp; Optimal Use.</span></h1>
        <p className="hero-lede">In-depth assessments, continuous monitoring, and expert maintenance designed to protect your solar output and maximise self-consumption.</p>
        <div className="hero-actions">
          <Button href="#section-fit-system-check-intro">Explore Solar System</Button>
          <Button href="#section-battery-opportunity-calculator" secondary>Explore Battery Options</Button>
        </div>
        <p className="hero-note"><Icon name="check" size={17} /> Complimentary Energy Management Assessment with no obligations.</p>
      </div>
      <div className="service-grid">
        {serviceCards.map((card) => <FeatureCard key={card.title} {...card} />)}
      </div>
    </section>
  );
}
