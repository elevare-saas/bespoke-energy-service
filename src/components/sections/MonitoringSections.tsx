import { Button } from '../ui/Button';
import { FeatureCard } from '../ui/FeatureCard';
import { Icon } from '../ui/Icon';
import { SectionIntro } from '../ui/SectionIntro';
import { diagnostics, monitoringCards, serviceCards } from '../../data/siteContent';

const sampleSolarOutput = [
  { day: 'Mon', expected: 17.8, actual: 15.2 },
  { day: 'Tue', expected: 20.4, actual: 18.1 },
  { day: 'Wed', expected: 16.1, actual: 14.4 },
  { day: 'Thu', expected: 19.2, actual: 17.0 },
  { day: 'Fri', expected: 14.6, actual: 12.1 },
  { day: 'Sat', expected: 21.3, actual: 19.0 },
  { day: 'Sun', expected: 18.7, actual: 15.7 },
];

export function WhatWeDoSection() {
  return (
    <section className="section what-we-do-section" id="section-what-we-do">
      <div className="what-we-do-heading">
        <h2>What We Do</h2>
      </div>
      <div className="what-we-do-grid">
        {serviceCards.map((card) => (
          <article className="what-we-do-card" key={card.title} tabIndex={0}>
            <div
              className="what-we-do-card-description"
              style={{ backgroundImage: `linear-gradient(180deg, rgba(5,11,21,.74), rgba(5,11,21,.92)), url("${card.backgroundImage}")` }}
            >
              <p>{card.text}</p>
            </div>
            <div className="what-we-do-card-face">
              <Icon name={card.icon} size={64} />
              <h3>{card.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function RevenueMonitoringSection() {
  const expectedWeeklyOutput = sampleSolarOutput.reduce((total, day) => total + day.expected, 0);
  const actualWeeklyOutput = sampleSolarOutput.reduce((total, day) => total + day.actual, 0);
  const outputDifference = Math.round(((actualWeeklyOutput - expectedWeeklyOutput) / expectedWeeklyOutput) * 100);
  const chartMaximum = Math.ceil(Math.max(...sampleSolarOutput.map((day) => day.expected)) / 8) * 8;
  const chartTicks = [chartMaximum, Math.round(chartMaximum * 2 / 3), Math.round(chartMaximum / 3), 0];

  return (
    <section className="section dark-section what-can-do-section" id="section-fit-system-check-intro">
      <div className="split-layout">
        <div className="copy-column">
          <SectionIntro eyebrow="" title="What Can Do" text="Many UK solar users rely on outdated mechanical meters that silently fail. Problems like inverter shutdowns, corrosion, or panel wear stop generation without notice, leading to extended, unnoticed revenue impacts." />
          <ul className="check-list">
            <li><Icon name="check" /> <span><b>Hidden Faults:</b> Without active monitoring, outages often remain unnoticed.</span></li>
            <li><Icon name="check" /> <span><b>Revenue Drain:</b> Gradual equipment degradation reduces your earnings.</span></li>
            <li><Icon name="check" /> <span><b>No Early Warnings:</b> Traditional meters don’t alert you, increasing risk of loss.</span></li>
          </ul>
          <Button href="#section-fit-health-check-dashboard">Start My Bespoke Energy Check</Button>
        </div>
        <div className="insight-panel">
          <div className="dashboard-status">
            <div><span>System size</span><strong>4.2 kWp</strong></div>
            <span className="dashboard-period">Last 7 days</span>
          </div>
          <div className="dashboard-kpis">
            <div><span>Actual</span><strong>{actualWeeklyOutput.toFixed(1)} <small>kWh</small></strong></div>
            <div><span>Expected</span><strong>{expectedWeeklyOutput.toFixed(1)} <small>kWh</small></strong></div>
            <div className="dashboard-kpi-difference"><span>Difference</span><strong>{outputDifference}%</strong></div>
          </div>
          <div className="output-chart">
            <div className="chart-label"><span>Daily generation</span><b>kWh</b></div>
            <div className="chart-plot">
              <div className="chart-y-axis">{chartTicks.map((tick) => <span key={tick}>{tick}</span>)}</div>
              <div className="chart-bars">
                {sampleSolarOutput.map((day) => (
                  <div className="chart-day" key={day.day} role="img" aria-label={`${day.day}: ${day.actual} kilowatt-hours actual, ${day.expected} kilowatt-hours expected`}>
                    <span className="chart-bar-pair">
                      <i className="chart-expected" title={`${day.expected} kWh expected`} style={{ height: `${(day.expected / chartMaximum) * 100}%` }} />
                      <i className="chart-actual" title={`${day.actual} kWh actual`} style={{ height: `${(day.actual / chartMaximum) * 100}%` }} />
                    </span>
                    <span className="chart-day-label">{day.day}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="chart-legend"><span><i className="legend-green" /> Expected</span><span><i /> Actual</span></div>
          </div>
          <div className="dashboard-alert">
            <p><strong>{outputDifference === 0 ? 'On target' : `${Math.abs(outputDifference)}% ${outputDifference < 0 ? 'below' : 'above'} expected`}</strong><span>Persistent gaps may indicate shading or system faults.</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DiagnosticsSection() {
  return (
    <section className="section how-it-works-section" id="section-performance-review-stats">
      <SectionIntro eyebrow="" title="How It Works" />
      <div className="card-grid three">
        {diagnostics.map((item) => <FeatureCard key={item.title} {...item} showIcon={false} />)}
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
