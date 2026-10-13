import { useState } from 'react';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { SectionIntro } from '../ui/SectionIntro';
import { Slider } from '../ui/Slider';
import { boardImage, inverterImage, lifecycle, surgeControlImage, surgeImage } from '../../data/siteContent';

export function SurgeProtectionSection() {
  return (
    <section className="section dark-section" id="section-surge-protection-tech">
      <SectionIntro eyebrow="INDUSTRIAL-GRADE SURGE PROTECTION" title="Robust Surge Protection to Secure System Reliability" text="Effective defense against transient surges, lightning strikes, and equipment damage to ensure your solar and battery systems remain dependable." />
      <div className="photo-feature">
        <img src={surgeImage} alt="Heavy duty AC and DC rotary isolator electrical setup installed adjacent to solar inverter" />
        <div className="photo-copy">
          <span className="eyebrow">ENGINEERED FOR SOLAR SYSTEMS</span>
          <h3>Advanced AC/DC Surge Voltage Control</h3>
          <p>Grid fluctuations and lightning-induced voltage spikes pose risks to inverters. Our dual-channel SPD units react instantly, channeling surges safely to ground.</p>
          <ul className="check-list compact">
            <li><Icon name="check" /> Responds to surges in less than 25 nanoseconds</li>
            <li><Icon name="check" /> Separate protection zones for DC arrays and AC grids</li>
            <li><Icon name="check" /> Clear cartridge indicators to monitor system health</li>
          </ul>
        </div>
      </div>
      <div className="photo-feature reverse">
        <div className="photo-copy">
          <span className="eyebrow">SAFETY, QUALITY &amp; COMPLIANCE</span>
          <h3>Trusted Fire Safety Standards and Compliance</h3>
          <p>Robust housings safeguard your assets while optimizing system efficiency.</p>
          <ul className="check-list compact">
            <li><Icon name="check" /> Comprehensive surge protection tailored for solar energy setups</li>
            <li><Icon name="check" /> Weather-resistant, sealed enclosures for lasting durability</li>
            <li><Icon name="check" /> Advanced thermal regulation to ensure consistent performance</li>
          </ul>
        </div>
        <img src={boardImage} alt="Internal view of an industrial solar inverter surge protection board and modular circuit breakers" />
      </div>
    </section>
  );
}

export function BatteryProtectionSection() {
  return (
    <section className="section" id="section-battery-storage-solutions">
      <SectionIntro eyebrow="INDUSTRIAL SURGE PROTECTION SOLUTIONS" title="Cutting-Edge Surge Protection Tailored for Solar Systems" text="Defend your solar and Feed-in Tariff systems against lightning strikes, grid instabilities, and thermal overload using our industrial-grade surge containment technology." />
      <div className="photo-feature">
        <img src={surgeControlImage} alt="AC and DC isolator surge protection setup with high-spec containment components" />
        <div className="photo-copy">
          <span className="eyebrow">RELIABLE SYSTEM ISOLATION</span>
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
        <div><Icon name="shield" /><p><b>Industrial-grade safety</b><span>Built to protect essential system components.</span></p></div>
        <div><Icon name="bolt" /><p><b>Fast surge response</b><span>Designed to control transient electrical events.</span></p></div>
        <div><Icon name="check" /><p><b>Reliable isolation</b><span>Clear indicators support simple system checks.</span></p></div>
      </div>
      <div className="secondary-photo"><img src={inverterImage} alt="Inverter surge protection board and high-grade thermal isolation housing" /></div>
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
  return (
    <section className="section dark-section calculator-section" id="section-battery-opportunity-calculator">
      <SectionIntro eyebrow="ECO ENERGY PROTECT MANAGEMENT" title="Explore Your Battery Opportunity" text="Discover how your solar battery storage lowers peak evening expenses, maximizes clean energy use, and enhances system resilience independently from the grid." />
      <div className="calculator">
        <div className="calculator-controls">
          <h3><span className="icon-tile"><Icon name="solar" /></span> Renewable Energy System Analysis</h3>
          <Slider label="Installed Solar Capacity (kWp)" value={capacity} min={1} max={12} step={0.1} suffix=" kWp" onChange={setCapacity} />
          <Slider label="Annual Electricity Usage (kWh)" value={usage} min={1500} max={9000} step={100} suffix=" kWh" onChange={setUsage} />
          <Slider label="Peak Electricity Tariff (p/kWh)" value={tariff} min={10} max={60} step={1} suffix=" p" onChange={setTariff} />
          <Slider label="Recommended Battery Capacity (kWh)" value={battery} min={2} max={20} step={0.1} suffix=" kWh" onChange={setBattery} />
        </div>
        <div className="calculator-results">
          <div className="savings-card"><span>Projected Annual Savings</span><strong>£{savings.toLocaleString('en-GB')} <small>/yr</small></strong><p>Maximise self-consumption and tariff benefits</p><div className="savings-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
          <div className="result-pair"><div><span>Energy Self-Consumption Rate</span><strong>{selfUse}%</strong></div><div><span>Solar Surplus Retained</span><strong>{surplus.toLocaleString('en-GB')} kWh</strong></div></div>
          <div className="independence"><div><span>Grid Independence Index</span><b>{selfUse}% Solar/Stored</b></div><div className="progress-track"><span style={{ width: `${selfUse}%` }} /></div></div>
          <Button href="#section-final-system-check-cta">Explore Battery Solutions</Button>
          <p className="fine-print">Results are estimates based on UK seasonal sunlight patterns and typical household energy consumption.</p>
        </div>
      </div>
    </section>
  );
}

export function SolarTimelineSection() {
  return (
    <section className="section dark-section timeline-section" id="section-solar-system-evolution">
      <SectionIntro eyebrow="SOLAR SYSTEM PROTECTION TIMELINE" title="Is Your Solar System More Than 10 Years Old? Safeguard & Maximise Your Investment" text="Solar energy systems gradually lose efficiency due to thermal stress, insulation aging, and inverter wear. Understand key lifecycle phases from commissioning through strategic upgrades to maintain long-term stability and optimize self-consumption." />
      <div className="timeline">
        {lifecycle.map((item, index) => (
          <article className="timeline-item" key={item.title}>
            <span className="timeline-index">0{index + 1}</span>
            <div className="timeline-content"><div className="timeline-heading"><h3>{item.title}</h3><span>{item.period}</span></div><p>{item.text}</p><div className="timeline-metric">{item.metric}<strong>{item.value}</strong></div></div>
          </article>
        ))}
      </div>
      <div className="center-action"><Button href="#section-fit-health-check-dashboard">Begin My Free Evaluation</Button><p>Complimentary Solar Energy System Evaluation</p></div>
    </section>
  );
}

export function SystemReportSection() {
  return (
    <section className="section dark-section report-section" id="section-fit-health-check-dashboard">
      <SectionIntro eyebrow="ECO ENERGY PROTECT SYSTEM REPORT" title="Advanced Monitoring for Your Solar & FiT System" text="Monitor live diagnostics of your solar array’s performance, Feed-in Tariff yield, and system status for effective energy control." />
      <div className="report-card">
        <div className="report-header"><span><i className="status-dot" /> SYSTEM DIAGNOSTIC TELEMETRY #FIT-8829</span><b>Active Feed-in Tariff</b></div>
        <div className="report-stats">
          <div><span>Installation Year</span><strong>2014</strong><em>Review Recommended</em></div>
          <div><span>Solar Capacity</span><strong>3.84 <small>kWp</small></strong><em>16 Monocrystalline Panels</em></div>
          <div><span>Generation vs Target</span><strong>74.2 <small>%</small></strong><em>25.8% Below Expected</em></div>
          <div><span>Estimated Annual Loss</span><strong>£380 <small>/yr</small></strong><em>Missed Feed-in Tariff Income</em></div>
        </div>
        <div className="report-body">
          <div className="performance-panel">
            <div className="report-subhead"><h3>System Performance &amp; Degradation</h3><span>Last Audit: Sept 2026</span></div>
            <div className="performance-row"><span>Current Energy Generation</span><strong>2,850 kWh / yr</strong></div>
            <div className="performance-row"><span>Potential Output with Service</span><strong className="green-text">3,840 kWh / yr</strong></div>
            <div className="generation-bars"><span style={{ height: '60%' }} /><span style={{ height: '72%' }} /><span style={{ height: '65%' }} /><span style={{ height: '84%' }} /><span style={{ height: '68%' }} /><span style={{ height: '92%' }} /><span style={{ height: '75%' }} /><span style={{ height: '88%' }} /><span style={{ height: '62%' }} /><span style={{ height: '80%' }} /></div>
            <p>Output is below optimal. Key issues include aging inverter capacitors. Address these to boost stability and self-use.</p>
          </div>
          <div className="health-panel"><h3>Component Health Summary</h3>{[['PV String Isolation', 'Optimal (98%)'], ['Surge Protection', 'Not Installed'], ['Inverter Efficiency', 'Reduced (78%)'], ['Battery Integration Readiness', 'Compatible with Upgrades']].map(([label, value]) => <div className="health-row" key={label}><span><i className={value.startsWith('Optimal') || value.startsWith('Compatible') ? 'health-dot' : 'health-dot warning'} />{label}</span><b>{value}</b></div>)}</div>
        </div>
      </div>
      <div className="report-cta"><p>Receive an in-depth analysis of your system’s efficiency, inverter health, and tailored recommendations to maximise your Feed-in Tariff benefits.</p><Button href="#section-ILoNgoM2mI">Start My Eco Energy System Check</Button><span>✓ Complimentary Eco Energy Protect Initial Assessment • No Commitment Needed</span></div>
    </section>
  );
}
