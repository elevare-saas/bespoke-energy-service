import {
  HeroSection,
  RevenueMonitoringSection,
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
      <RevenueMonitoringSection />
      <DiagnosticsSection />
      <SurgeProtectionSection />
      <BatteryProtectionSection />
      <BatteryCalculatorSection />
      <SystemMonitoringSection />
      <SolarTimelineSection />
      <SystemReportSection />
      <BenefitsSection />
      <SystemDetailsFaqSection />
      <ProtectionComparisonSection />
      <VulnerabilityMonitoringSection />
      <ProtectionJourneySection />
      <AboutSection />
      <FinalCallToActionSection />
      <ContactSection />
    </main>
  );
}
