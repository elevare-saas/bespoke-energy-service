import { logo } from '../../data/siteContent';

export function SiteFooter() {
  return (
    <footer className="site-footer" id="section-eco-energy-footer">
      <div className="footer-main">
        <div className="footer-brand"><img src={logo} alt="ECO ENERGY PROTECTION GROUP Logo" /><b>ECO ENERGY PROTECTION GROUP</b><strong>Trusted Protection for Your Solar Investment</strong><p>Specialists in securing UK solar and Feed-in Tariff systems with innovative monitoring, maintenance, and upgrade services.</p></div>
        <div><h3>Upgrades &amp; Solutions</h3><a href="#section-fit-system-check-intro">Solar System Monitoring</a><a href="#section-protection-services-grid">System Enhancements</a><a href="#section-battery-storage-solutions">Battery Storage Solutions</a><a href="#section-surge-protection-tech">Surge &amp; Inverter Protection</a><a href="#section-new-system-protection">Upgrade Options</a></div>
        <div><h3>About Eco Energy Protect</h3><a href="#section-why-eco-energy-protection">Who We Are</a><a href="#section-performance-review-stats">Engineering Quality</a><a href="#section-energy-protection-journey">Our Approach</a><a href="#section-final-system-check-cta">Schedule a System Check</a></div>
        <div><h3>Customer Care</h3><p>UK Technical Support Line:<br /><a href="tel:02036421210">020 3642 1210</a></p><p>System Diagnostics &amp; Audits:<br /><a href="mailto:support@ecoenergyprotection.co.uk">support@ecoenergyprotection.co.uk</a></p><p>Mon - Fri: 8:30am - 6:00pm</p></div>
      </div>
      <div className="footer-form">
        <iframe
          title="Schedule an Eco Energy Protect review"
          src="https://api.leadconnectorhq.com/widget/form/hcJNSyBuNXgRNhTGn66Y"
          loading="lazy"
        />
      </div>
      <div className="footer-socials">
        <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
        <a href="https://facebook.com" aria-label="Facebook">f</a>
        <a href="https://twitter.com" aria-label="X">X</a>
      </div>
      <div className="footer-bottom"><span>© 2026 ECO ENERGY PROTECTION GROUP. All rights reserved.</span><div><a href="#section-fit-system-check-intro">Privacy Policy</a><i>•</i><a href="#section-fit-system-check-intro">Terms &amp; Conditions</a></div></div>
    </footer>
  );
}
