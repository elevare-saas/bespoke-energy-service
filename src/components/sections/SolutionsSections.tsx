import { useState } from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { SectionIntro } from '../ui/SectionIntro';
import { Slider } from '../ui/Slider';
import { boardImage, inverterImage, lifecycle, surgeControlImage, surgeImage } from '../../data/siteContent';
import { monthlySolarReadings, solarSystemDetails } from '../../data/solarPerformance';

let twinkleSeed = 0x6d2b79f5;
const nextTwinkleRandom = () => {
  twinkleSeed = (Math.imul(twinkleSeed, 1664525) + 1013904223) >>> 0;
  return twinkleSeed / 4294967296;
};
const twinkleLights = Array.from({ length: 320 }, () => ({
  x: nextTwinkleRandom() * 1200,
  y: nextTwinkleRandom() * 350,
  radius: 0.55 + nextTwinkleRandom() * 0.8,
  duration: 1.5 + nextTwinkleRandom() * 2.5,
  delay: -nextTwinkleRandom() * 4,
}));

export function SurgeProtectionSection() {
  return (
    <section className="section dark-section surge-protection-section" id="section-surge-protection-tech">
      <div className="section-intro surge-system-heading">
        <h2>
          <span className="surge-title-primary">MEET THE <span className="report-heading-highlight">ECO ENERGY</span></span>
          <span className="surge-title-primary">PROTECT SYSTEM</span>
        </h2>
      </div>
      <div className="surge-protection-panels">
        <div className="surge-protection-feature">
          <img src={surgeImage} alt="Heavy duty AC and DC rotary isolator electrical setup installed adjacent to solar inverter" />
          <div className="surge-protection-copy">
            <div className="surge-protection-details">
              <h3>Advanced AC/DC Surge Voltage Control</h3>
              <p>Grid fluctuations and lightning-induced voltage spikes pose risks to inverters. Our dual-channel SPD units react instantly, channeling surges safely to ground.</p>
              {/* <ul className="check-list compact">
                <li><Icon name="check" /> Responds to surges in less than 25 nanoseconds</li>
                <li><Icon name="check" /> Separate protection zones for DC arrays and AC grids</li>
                <li><Icon name="check" /> Clear cartridge indicators to monitor system health</li>
              </ul> */}
            </div>
          </div>
        </div>
        <div className="surge-protection-feature surge-compliance-feature">
          <div className="surge-protection-copy">
            <h2>Trusted Fire Safety Standards and Compliance</h2>
            <p className="surge-protection-lede">Robust housings safeguard your assets while optimizing system efficiency.</p>
            {/* <ul className="check-list compact">
              <li><Icon name="check" /> Comprehensive surge protection tailored for solar energy setups</li>
              <li><Icon name="check" /> Weather-resistant, sealed enclosures for lasting durability</li>
              <li><Icon name="check" /> Advanced thermal regulation to ensure consistent performance</li>
            </ul> */}
          </div>
          <img className="surge-compliance-image" src={boardImage} alt="Internal view of an industrial solar inverter surge protection board and modular circuit breakers" />
        </div>
      </div>
    </section>
  );
}

export function BatteryProtectionSection() {
  return (
    <section className="section battery-protection-section" id="section-battery-storage-solutions">
      <SectionIntro eyebrow="" title="Cutting-Edge Surge Protection Tailored for Solar Systems" text="" />
      {/* <SectionIntro eyebrow="" title="Cutting-Edge Surge Protection Tailored for Solar Systems" text="Defend your solar and Feed-in Tariff systems against lightning strikes, grid instabilities, and thermal overload using our industrial-grade surge containment technology." /> */}
      <div className="photo-feature">
        <img src={surgeControlImage} alt="AC and DC isolator surge protection setup with high-spec containment components" />
        <div className="photo-copy">
          <h3>Immediate Surge Suppression with Reliable System Isolation</h3>
          <p>Rapid high-voltage surges pose risks in fractions of a second. Our advanced multi-stage AC/DC isolators intercept surge events early, safeguarding inverters and ensuring system resilience.</p>
          <ul className="check-list compact">
            <li><Icon name="check" /> Instant activation of Type 1+2 surge arrestors within sub-nanoseconds</li>
            <li><Icon name="check" /> Dual-pole DC isolation ensuring continuous operational stability</li>
            <li><Icon name="check" /> Real-time LED indicators for immediate system diagnostics</li>
          </ul>
        </div>
      </div>
      <div className="mini-benefits">
        <div><b>Industrial-grade safety</b></div>
        <div><b>Fast surge response</b></div>
        <div><b>Reliable isolation</b></div>
      </div>
      <div className="secondary-photo">
        <img src={inverterImage} alt="Inverter surge protection board and high-grade thermal isolation housing" />
        <svg className="secondary-photo-lights" viewBox="0 0 1200 350" preserveAspectRatio="none" aria-hidden="true">
          {twinkleLights.map(({ x, y, radius, duration, delay }, index) => (
            <circle
              className="twinkle-light"
              key={index}
              cx={x}
              cy={y}
              r={radius}
              style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
            />
          ))}
        </svg>
      </div>
    </section>
  );
}

export function BatteryCalculatorSection() {
  const [capacity, setCapacity] = useState(4);
  const [usage, setUsage] = useState(4200);
  const [tariff, setTariff] = useState(29);
  const [battery, setBattery] = useState(5.6);
  const savings = Math.round(943 * (tariff / 29) * (usage / 4200) * (capacity / 4) * (battery / 5.6));
  const selfUse = Math.min(92, Math.round(66 + (battery - 5.6) * 2.3 + (capacity - 4) * 1.5));
  const surplus = Math.round(1613 * capacity / 4);
  const totalYieldFactor = monthlySolarReadings.reduce((total, month) => total + month.yieldFactor, 0);
  const monthlySavings = monthlySolarReadings.map((month) => ({
    ...month,
    savings: savings * month.yieldFactor / totalYieldFactor,
  }));
  const maxMonthlySavings = Math.max(...monthlySavings.map((month) => month.savings));
  return (
    <section className="section dark-section calculator-section" id="section-battery-opportunity-calculator">
      <SectionIntro eyebrow="" title="Explore Your Battery Opportunity" text="" />
      {/* <SectionIntro eyebrow="" title="Explore Your Battery Opportunity" text="Discover how your solar battery storage lowers peak evening expenses, maximizes clean energy use, and enhances system resilience independently from the grid." /> */}
      <div className="calculator">
        <div className="calculator-controls">
          <h3><span className="icon-tile"><Icon name="solar" /></span> Renewable Energy System Analysis</h3>
          <Slider label="Installed Solar Capacity (kWp)" value={capacity} min={1} max={12} step={0.1} suffix=" kWp" onChange={setCapacity} />
          <Slider label="Annual Electricity Usage (kWh)" value={usage} min={1500} max={9000} step={100} suffix=" kWh" onChange={setUsage} />
          <Slider label="Peak Electricity Tariff (p/kWh)" value={tariff} min={10} max={60} step={1} suffix=" p" onChange={setTariff} />
          <Slider label="Recommended Battery Capacity (kWh)" value={battery} min={2} max={20} step={0.1} suffix=" kWh" onChange={setBattery} />
        </div>
        <div className="calculator-results">
          <div className="savings-card"><span>Projected Annual Savings</span><strong>£{savings.toLocaleString('en-GB')} <small>/yr</small></strong><p>Maximise self-consumption and tariff benefits</p><div className="savings-chart" aria-label="Projected monthly savings distribution">
            {monthlySavings.map((month) => <i key={month.month} title={`${month.month}: £${Math.round(month.savings).toLocaleString('en-GB')}`} style={{ height: `${month.savings / maxMonthlySavings * 100}%` }} />)}
          </div></div>
          <div className="result-pair"><div><span>Energy Self-Consumption Rate</span><strong>{selfUse}%</strong></div><div><span>Solar Surplus Retained</span><strong>{surplus.toLocaleString('en-GB')} kWh</strong></div></div>
          <div className="independence"><div><span>Grid Independence Index</span><b>{selfUse}% Solar/Stored</b></div><div className="progress-track"><span style={{ width: `${selfUse}%` }} /></div></div>
          <Button href="#section-final-system-check-cta">Explore Battery Solutions</Button>
        </div>
      </div>
    </section>
  );
}

export function SolarTimelineSection() {
  return (
    <section className="section dark-section timeline-section" id="section-solar-system-evolution">
      <SectionIntro eyebrow="" title="Is Your Solar System More Than 10 Years Old? Safeguard & Maximise Your Investment" text="" />
      <div className="timeline">
        {lifecycle.map((item, index) => (
          <article className="timeline-item" key={item.title}>
            <span className="timeline-index">0{index + 1}</span>
            <div className="timeline-content"><div className="timeline-heading"><h3>{item.title}</h3><span>{item.period}</span></div><p>{item.text}</p><div className="timeline-metric">{item.metric}<strong>{item.value}</strong></div></div>
          </article>
        ))}
      </div>
      <div className="center-action"><Button href="#section-fit-health-check-dashboard">Begin My Free Evaluation</Button></div>
    </section>
  );
}

export function SystemReportSection() {
  const systemCapacity = solarSystemDetails.panelCount * solarSystemDetails.panelWatts / 1000;
  const installationYear = new Date().getFullYear() - solarSystemDetails.systemAgeYears;
  const annualTarget = systemCapacity * solarSystemDetails.annualYieldPerKwp;
  const annualActual = monthlySolarReadings.reduce((total, month) => total + month.actualKwh, 0);
  const generationRate = annualActual / annualTarget * 100;
  const generationShortfall = annualTarget - annualActual;
  const estimatedAnnualLoss = Math.round(generationShortfall * solarSystemDetails.exportTariffPencePerKwh / 100);
  const pvStringIsolation = solarSystemDetails.pvStringInsulationMOhm / solarSystemDetails.requiredPvStringInsulationMOhm * 100;
  const inverterEfficiency = solarSystemDetails.inverterTestOutputKwh / solarSystemDetails.inverterTestInputKwh * 100;
  const monthlyPerformance = monthlySolarReadings.map((month) => ({
    ...month,
    targetKwh: systemCapacity * month.yieldFactor,
  }));
  const maxMonthlyGeneration = Math.max(...monthlyPerformance.map((month) => month.targetKwh));
  const latestAudit = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric' }).format(new Date());
  return (
    <section className="section dark-section report-section" id="section-fit-health-check-dashboard">
      <SectionIntro eyebrow="" title="Advanced Monitoring for Your Solar & FiT System" text="" />
      <div className="report-card">
        <div className="report-header"><span><i className="status-dot" /> SYSTEM DIAGNOSTIC TELEMETRY</span><b>Active Feed-in Tariff</b></div>
        <div className="report-stats">
          <div><span>Installation Year</span><strong>{installationYear}</strong><em>{solarSystemDetails.systemAgeYears} years in service</em></div>
          <div><span>Solar Capacity</span><strong>{systemCapacity.toFixed(2)} <small>kWp</small></strong><em>{solarSystemDetails.panelCount} panels × {solarSystemDetails.panelWatts} W</em></div>
          <div><span>Generation vs Target</span><strong>{generationRate.toFixed(1)} <small>%</small></strong><em>{(100 - generationRate).toFixed(1)}% below expected</em></div>
          <div><span>Estimated Annual Loss</span><strong>£{estimatedAnnualLoss.toLocaleString('en-GB')} <small>/yr</small></strong><em>{Math.round(generationShortfall).toLocaleString('en-GB')} kWh below target</em></div>
        </div>
        <div className="report-body">
          <div className="performance-panel">
            <div className="report-subhead"><h3>System Performance &amp; Degradation</h3><span>Report generated: {latestAudit}</span></div>
            <div className="performance-row"><span>Current Energy Generation</span><strong>{annualActual.toLocaleString('en-GB')} kWh / yr</strong></div>
            <div className="performance-row"><span>Potential Output with Service</span><strong className="green-text">{annualTarget.toLocaleString('en-GB')} kWh / yr</strong></div>
            <div className="generation-bars" aria-label="Monthly energy generation, scaled to the highest month">
              {monthlyPerformance.map((month) => (
                <div className="generation-bar-pair" key={month.month} title={`${month.month}: ${month.actualKwh} kWh actual, ${month.targetKwh} kWh target`}>
                  <i className="generation-bar-target" style={{ height: `${month.targetKwh / maxMonthlyGeneration * 100}%` }} />
                  <i className="generation-bar-actual" style={{ height: `${month.actualKwh / maxMonthlyGeneration * 100}%` }} />
                </div>
              ))}
            </div>
            <p>Output is below optimal. Key issues include aging inverter capacitors. Address these to boost stability and self-use.</p>
          </div>
          <div className="health-panel"><h3>Component Health Summary</h3>{[
            ['PV String Isolation', `Optimal (${pvStringIsolation.toFixed(0)}%)`],
            ['Surge Protection', 'Not Installed'],
            ['Inverter Efficiency', `Reduced (${inverterEfficiency.toFixed(0)}%)`],
            ['Battery Integration Readiness', 'Compatible with Upgrades'],
          ].map(([label, value]) => <div className="health-row" key={label}><span><i className={value.startsWith('Optimal') || value.startsWith('Compatible') ? 'health-dot' : 'health-dot warning'} />{label}</span><b>{value}</b></div>)}</div>
        </div>
      </div>
      <div className="report-cta"><p className="small-note">Illustrative figures calculated from sample system specifications and monthly readings.</p><Button href="/dashboard">Start My Eco Energy System Check</Button></div>
    </section>
  );
}
