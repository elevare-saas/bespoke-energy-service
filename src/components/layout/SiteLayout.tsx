import { useEffect, type ReactNode } from 'react';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

export function SiteLayout({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const revealTitle = (target: Element) => {
      target.querySelectorAll('h2').forEach((title) => title.classList.add('is-visible'));
      if (target.matches('h2')) target.classList.add('is-visible');
    };

    const titleObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealTitle(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    const contentObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    const cardGridObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-entered');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.18 });

    document.documentElement.classList.add('scroll-effects-ready');
    const titleTargets = new Set<Element>();
    document.querySelectorAll('main section h2').forEach((title) => {
      title.classList.add('scroll-title-reveal');
      const target = title.parentElement;
      if (!target || titleTargets.has(target)) return;
      titleTargets.add(target);
      titleObserver.observe(target);
    });
    document.querySelectorAll([
      'main section > .section-intro > .eyebrow',
      'main section > .section-intro > .section-lede',
      'main section > .split-layout',
      'main section > .card-grid > .feature-card',
      'main section > .copy-column > .check-list',
      'main section > .insight-panel',
      'main section > .comparison-grid > .comparison-card',
      'main section > .step-grid > .step-card',
      'main section > .timeline > .timeline-item',
      'main section > .faq-list > details',
      'main section > .benefits-orbit > .benefit-circle',
      'main section > .photo-feature',
      'main section > .mini-benefits',
      'main section > .secondary-photo',
      'main section > .calculator',
      'main section > .report-card',
      'main section > .report-cta',
      'main section > .final-inner > p',
      'main section > .final-inner > .hero-actions',
      'main section.about-section > img',
      'main section.about-section > .about-copy',
      'main section > .surge-protection-panels > .surge-protection-feature',
      'main section > .center-action',
    ].join(',')).forEach((content) => {
      content.classList.add('scroll-content-reveal');
      contentObserver.observe(content);
    });
    document.querySelectorAll('.what-we-do-grid').forEach((grid) => cardGridObserver.observe(grid));

    return () => {
      titleObserver.disconnect();
      contentObserver.disconnect();
      cardGridObserver.disconnect();
      document.documentElement.classList.remove('scroll-effects-ready');
    };
  }, []);

  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
