import { Button } from '../ui/Button';
import { FeatureCard } from '../ui/FeatureCard';
import { Icon } from '../ui/Icon';
import { SectionIntro } from '../ui/SectionIntro';
import { detailsImage, engineerImage, faqItems, finalImage, steps } from '../../data/siteContent';

export function BenefitsSection() {
  return (
    <section className="section results-section" id="section-system-benefit-results">
      <SectionIntro eyebrow="TRUSTED OUTCOMES" title="The Benefits of Eco Energy Protect" text="Insights Powered by UK Feed-in Tariff Solar Data" />
      <div className="card-grid four benefits-grid">
        <FeatureCard icon="chart" title="Up to 30%" text="Improved Self-Consumption Efficiency" />
        <FeatureCard icon="clock" title="10+ Years" text="Extended System Lifespan through Proactive Care" />
        <FeatureCard icon="shield" title="Full Coverage" text="Comprehensive Performance Reporting" />
        <FeatureCard icon="bolt" title="Around the Clock" text="Real-Time Energy System Monitoring" />
      </div>
    </section>
  );
}

export function SystemDetailsFaqSection() {
  return (
    <section className="section dark-section faq-section" id="section-system-details-help">
      <div className="faq-intro">
        <SectionIntro eyebrow="EFFORTLESS PROCESS, ZERO COMPLICATIONS" title="Uncertain About Your Solar System’s Specifications?" text="No manuals or serial numbers required. We leverage satellite mapping and UK databases to accurately identify your solar array and inverter specifications." />
        <Button href="#section-final-system-check-cta">Verify My Solar System</Button>
        <p className="small-note">Complimentary diagnostic summary: No technical expertise needed</p>
      </div>
      <div className="faq-list">{faqItems.map((item) => <details key={item.question}><summary>{item.question}<span>⌄</span></summary><p>{item.answer}</p></details>)}</div>
    </section>
  );
}

export function ProtectionComparisonSection() {
  return (
    <section className="section comparison-section" id="section-protection-vs-replacement">
      <SectionIntro eyebrow="PROTECTION VS REPLACEMENT INSIGHTS" title="Choose Protection Over Replacement" text="Discover the lasting advantages of proactive protection versus expensive reactive replacements." />
      <div className="comparison-grid">
        <article className="comparison-card hazard">
          <p className="eyebrow">UNPROTECTED SYSTEM HAZARDS</p><h3>Reactive Component Replacement</h3>
          <p>Postponing maintenance causes financial losses, costly urgent callouts, and extended downtime, impacting energy yield and export revenue.</p>
          <ul>{['Inverter replacements cost £2,500–£4,500+', 'Loss of 4–8 weeks of solar production and feed-in tariff', 'Unmonitored grid spikes pose risks to appliances and batteries', 'Emergency callout charges, scaffolding, and urgent diagnostics', 'Premature full-system refurbishment due to accelerated wear'].map(x => <li key={x}><span>×</span>{x}</li>)}</ul>
        </article>
        <article className="comparison-card protection">
          <p className="eyebrow">ENGINEERED ENERGY PROTECTION</p><h3>Proactive System Protection</h3>
          <p>Cutting-edge diagnostics minimise electrical stress and boost system dependability.</p>
          <ul>{['Comprehensive system health checks identify thermal and impedance issues early', 'No interruptions: continuous solar power and dependable tariff earnings', 'Prolonged lifespan of inverters, optimisers, and battery storage units', 'Affordable preventative maintenance to avoid expensive replacements'].map(x => <li key={x}><Icon name="check" size={17} />{x}</li>)}</ul>
        </article>
      </div>
      <div className="center-action"><Button href="#section-final-system-check-cta">Protect My System</Button><p>Certified UK Technicians • Prevent Inverter Damage • Immediate Support • Call <a href="tel:02036421210">020 3642 1210</a></p></div>
    </section>
  );
}

export function ProtectionJourneySection() {
  return (
    <section className="section journey-section" id="section-energy-protection-journey">
      <div className="journey-top">
        <div><SectionIntro eyebrow="ENERGY PROTECTION JOURNEY" title="Your Journey to Reliable System Protection & Performance" text="Our straightforward four-step process—from assessment to monitoring, maintenance, and upgrades—maximizes your solar investment." /></div>
        <div><Button href="#section-final-system-check-cta">Schedule My Solar Check</Button><p className="small-note">Book in under 2 minutes • No payment required • UK-wide service • Call: <a href="tel:02036421210">020 3642 1210</a></p></div>
      </div>
      <div className="step-grid">{steps.map(([number, title, text]) => <article className="step-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="section dark-section about-section" id="section-why-eco-energy-protection">
      <img src={engineerImage} alt="Certified Eco Energy Protection Group engineers examining solar technical schematics and UK safety specifications" />
      <div className="about-copy"><SectionIntro eyebrow="UK SOLAR ENERGY PROTECTION" title="Trusted Protection & Control" text="Eco Energy Protect offers expert monitoring, maintenance, and energy management tailored for UK solar PV systems, including Feed-in Tariff configurations. We optimise self-consumption and guarantee system reliability." />
        <p>Our specialists apply cutting-edge diagnostics, continuous surveillance, and proactive upkeep to safeguard your renewable systems and sustain optimal efficiency.</p>
        <ul className="check-list compact"><li><Icon name="check" /> In-depth Monitoring &amp; Transparent Energy Insights</li><li><Icon name="check" /> Ongoing Maintenance, Surge Guarding &amp; Consistent Performance</li></ul>
        <Button href="#section-ILoNgoM2mI">VERIFY MY SYSTEM</Button>
      </div>
    </section>
  );
}

export function FinalCallToActionSection() {
  return (
    <section className="final-cta" id="section-final-system-check-cta" style={{ backgroundImage: `linear-gradient(90deg, rgba(5,11,21,.94), rgba(5,11,21,.76)), url("${finalImage}")` }}>
      <div className="final-inner">
        <p className="eyebrow">FINAL STEP • VERIFY YOUR SYSTEM’S HEALTH</p>
        <h2>Your Solar System Deserves<br /> Reliable Protection</h2>
        <p>Ensure flawless operation and maximise your solar system’s efficiency with a certified energy protection check. Complete your independent review in just 60 seconds.</p>
        <div className="hero-actions"><Button href="#section-ILoNgoM2mI">Review Solar System Status</Button><Button href="#section-battery-opportunity-calculator" secondary>Explore Battery Protection</Button></div>
        <span className="assurance">✓ Independent Verification • ✓ No Personal Data Required • ✓ Instant Results in 60 Seconds</span>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section" id="section-ILoNgoM2mI" style={{ backgroundImage: `linear-gradient(90deg, rgba(5,11,21,.95), rgba(5,11,21,.8)), url("${detailsImage}")` }}>
      <div className="contact-copy">
        <p className="eyebrow">CONFIDENTIAL ENERGY AUDIT</p>
        <h2>Schedule Your<br /> Energy Review</h2>
        <p>No commitment required. Designed for UK solar homeowners aiming to increase self-use and evaluate battery integration.</p>
        <ul className="check-list compact"><li><Icon name="check" /> Comprehensive inverter and generation analysis</li><li><Icon name="check" /> Battery retrofit potential and return assessment</li><li><Icon name="check" /> Certified UK renewable energy experts</li></ul>
        <a className="button button-secondary" href="https://api.leadconnectorhq.com/widget/form/hcJNSyBuNXgRNhTGn66Y">Get Support <span className="button-arrow">→</span></a>
      </div>
    </section>
  );
}
