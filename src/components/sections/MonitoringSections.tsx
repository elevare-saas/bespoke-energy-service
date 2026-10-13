import { Button } from '../ui/Button';
import { FeatureCard } from '../ui/FeatureCard';
import { Icon } from '../ui/Icon';
import { SectionIntro } from '../ui/SectionIntro';
import { diagnostics, monitoringCards } from '../../data/siteContent';

export function RevenueMonitoringSection() {
  return (
    <section className="section dark-section" id="section-fit-system-check-intro">
      <div className="split-layout">
        <div className="copy-column">
          <SectionIntro eyebrow="SOLAR SYSTEM PROTECTION & MONITORING" title="Prevent Revenue Loss with Eco Energy Protect Monitoring" text="Many UK solar users rely on outdated mechanical meters that silently fail. Problems like inverter shutdowns, corrosion, or panel wear stop generation without notice, leading to extended, unnoticed revenue impacts." />
          <ul className="check-list">
            <li><Icon name="check" /> <span><b>Hidden Faults:</b> Without active monitoring, outages often remain unnoticed.</span></li>
            <li><Icon name="check" /> <span><b>Revenue Drain:</b> Gradual equipment degradation reduces your earnings.</span></li>
            <li><Icon name="check" /> <span><b>No Early Warnings:</b> Traditional meters don’t alert you, increasing risk of loss.</span></li>
          </ul>
          <Button href="#section-fit-health-check-dashboard">Start My Eco Energy Check</Button>
        </div>
        <div className="insight-panel">
          <div className="panel-topline"><span className="status-dot" /> ECO ENERGY PROTECT SYSTEM INSIGHTS <span className="live-label">LIVE</span></div>
          <div className="output-chart">
            <div className="chart-label"><span>Actual Output vs Expected</span><b>-68% VARIANCE</b></div>
            <div className="chart-bars"><span style={{ height: '94%' }} /><span style={{ height: '84%' }} /><span style={{ height: '78%' }} /><span style={{ height: '67%' }} /><span style={{ height: '56%' }} /><span style={{ height: '49%' }} /><span style={{ height: '42%' }} /><span style={{ height: '33%' }} /></div>
            <div className="chart-legend"><span><i className="legend-green" /> Expected</span><span><i /> Actual</span></div>
          </div>
          <div className="stat-row">
            <div><strong>42 Days</strong><span>Average Undetected Downtime</span></div>
            <div><strong>£640 - £1,280</strong><span>Estimated Annual Revenue Loss</span></div>
          </div>
          <p className="panel-caption"><Icon name="bolt" size={18} /> Standard meters miss zero-output periods. Our active monitoring delivers real-time updates on your solar system’s health.</p>
        </div>
      </div>
    </section>
  );
}

export function DiagnosticsSection() {
  return (
    <section className="section" id="section-performance-review-stats">
      <SectionIntro eyebrow="COMPREHENSIVE SYSTEM DIAGNOSTICS & MONITORING" title="Professional Review Highlights System Performance Issues" text="Utilizes advanced telemetry to uncover inefficiencies and system degradation beyond standard meter capabilities, ensuring peak performance." />
      <div className="card-grid three">
        {diagnostics.map((item) => <FeatureCard key={item.title} {...item} />)}
      </div>
    </section>
  );
}

export function SystemMonitoringSection() {
  return (
    <section className="section" id="section-protection-services-grid">
      <SectionIntro eyebrow="SYSTEM PROTECTION & MONITORING" title="Advanced Diagnostics Reveal Hidden System Inefficiencies" text="Traditional meters only measure total output. Our precise diagnostics detect subtle energy losses across your solar and electrical system for reliable, efficient performance." />
      <div className="card-grid four">
        {monitoringCards.map((item) => <FeatureCard key={item.title} {...item} />)}
      </div>
    </section>
  );
}

export function VulnerabilityMonitoringSection() {
  return (
    <section className="section dark-section" id="section-new-system-protection">
      <SectionIntro eyebrow="SYSTEM PROTECTION & ENERGY MANAGEMENT" title="Expert Monitoring Uncovers System Vulnerabilities" text="While basic meters report net generation, hidden inefficiencies go unnoticed. Our ongoing monitoring detects system degradation to safeguard your Feed-in Tariff revenue." />
      <div className="card-grid three">
        <FeatureCard icon="chart" title="Real-Time Inverter Performance Tracking" text="Notifies you of early efficiency drops, capacitor issues, and thermal constraints—enabling preemptive maintenance to prevent inverter failure and maintain output." />
        <FeatureCard icon="solar" title="Advanced Panel Cell Diagnostics" text="Identifies micro-cracks, string imbalances, and diode faults beyond basic meter detection, enhancing maintenance and optimising your self-consumption." />
        <FeatureCard icon="arrows" title="Comprehensive Grid Export Validation" text="Continuously monitors export variances, voltage thresholds, and network operator parameters to ensure your system's stability and compliance with Feed-in Tariff standards." />
      </div>
    </section>
  );
}
