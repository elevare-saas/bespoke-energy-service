import {
  HeroSection,
  RevenueMonitoringSection,
  WhatWeDoSection,
  DiagnosticsSection,
  SurgeProtectionSection,
  BatteryProtectionSection,
  BatteryCalculatorSection,
  SystemMonitoringSection,
  SolarTimelineSection,
  SystemReportSection,
  BenefitsSection,
  SystemDetailsFaqSection,
  ProtectionComparisonSection,
  VulnerabilityMonitoringSection,
  ProtectionJourneySection,
  AboutSection,
  FinalCallToActionSection,
  ContactSection,
} from '../components/sections';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <WhatWeDoSection />
      <RevenueMonitoringSection />
      <DiagnosticsSection />
      <SolarTimelineSection />

      <AboutSection />
      {/* MEET THE BESPOKE ENERGY SERVICE SYSTEM  */}
      <SurgeProtectionSection />
      <BatteryProtectionSection />
      <SystemReportSection />
      {/* <SystemMonitoringSection /> */}
      <ProtectionComparisonSection />
      <BatteryCalculatorSection />
      <BenefitsSection />
      


      <SystemDetailsFaqSection />
      {/* <VulnerabilityMonitoringSection /> */}
      {/* <ProtectionJourneySection /> */}
      {/* <ContactSection /> */}
      <FinalCallToActionSection />
    </main>
  );
}
