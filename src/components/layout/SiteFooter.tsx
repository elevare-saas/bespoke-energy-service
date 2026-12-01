import { useEffect, useRef, useState } from 'react';
import { logo } from '../../data/siteContent';

export function SiteFooter() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const contactButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isContactOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsContactOpen(false);
        contactButtonRef.current?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isContactOpen]);

  const closeContactForm = () => {
    setIsContactOpen(false);
    contactButtonRef.current?.focus();
  };

  return (
    <>
      <button
        className="fixed-contact-button"
        ref={contactButtonRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isContactOpen}
        onClick={() => setIsContactOpen(true)}
      >
        Contact Us
      </button>
      {isContactOpen && (
        <div
          className="contact-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeContactForm();
          }}
        >
          <section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
            <div className="contact-modal-header">
              <h2 id="contact-modal-title">Contact Us</h2>
              <button
                className="contact-modal-close"
                ref={closeButtonRef}
                type="button"
                aria-label="Close contact form"
                onClick={closeContactForm}
              >
                ×
              </button>
            </div>
            <iframe
              className="contact-modal-form"
              title="Schedule an Bespoke Energy Service review"
              src="https://api.leadconnectorhq.com/widget/form/hcJNSyBuNXgRNhTGn66Y"
            />
          </section>
        </div>
      )}
      <footer className="site-footer" id="section-bespoke-energy-footer">
        <div className="footer-main">
          <div className="footer-brand"><img src={logo} alt="BESPOKE ENERGY SERVICE Logo" /><strong>Trusted Protection for Your Solar Investment</strong><p>Specialists in securing UK solar and Feed-in Tariff systems with innovative monitoring, maintenance, and upgrade services.</p></div>
          <div><h3>Upgrades &amp; Solutions</h3><a href="#section-fit-health-check-dashboard">Solar System Monitoring</a><a href="#section-protection-vs-replacement">System Enhancements</a><a href="#section-battery-storage-solutions">Battery Storage Solutions</a><a href="#section-surge-protection-tech">Surge &amp; Inverter Protection</a><a href="#section-battery-opportunity-calculator">Battery Opportunity Calculator</a></div>
          <div><h3>About Bespoke Energy Service</h3><a href="#section-why-bespoke-energy-protection">Who We Are</a><a href="#section-performance-review-stats">How It Works</a><a href="#section-surge-protection-tech">Meet Bespoke Energy Service</a><a href="#section-final-system-check-cta">Schedule a System Check</a></div>
          <div><h3>Customer Care</h3><p>UK Technical Support Line:<br /><a href="tel:02036421210">020 3642 1210</a></p><p>System Diagnostics &amp; Audits:<br /><a href="mailto:support@ecoenergyprotection.co.uk">support@ecoenergyprotection.co.uk</a></p><p>Mon - Fri: 8:30am - 6:00pm</p></div>
        </div>
        <div className="footer-socials">
          <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
          <a href="https://facebook.com" aria-label="Facebook">f</a>
          <a href="https://twitter.com" aria-label="X">X</a>
        </div>
        <div className="footer-bottom"><span>© 2026 BESPOKE ENERGY SERVICE. All rights reserved.</span><div><a href="#section-fit-system-check-intro">Privacy Policy</a><i>•</i><a href="#section-fit-system-check-intro">Terms &amp; Conditions</a></div></div>
      </footer>
    </>
  );
}
