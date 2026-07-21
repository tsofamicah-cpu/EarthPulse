const bars = [
  { year: '2020', height: 58, bg: 'linear-gradient(to top, var(--emerald-deep), var(--emerald))' },
  { year: '2021', height: 62, bg: 'linear-gradient(to top, var(--emerald-deep), var(--emerald))' },
  { year: '2022', height: 68, bg: 'linear-gradient(to top, var(--emerald-deep), var(--ocean))' },
  { year: '2023', height: 75, bg: 'linear-gradient(to top, var(--ocean-deep), var(--ocean))' },
  { year: '2024', height: 85, bg: 'linear-gradient(to top, var(--ocean-deep), var(--ocean-bright))' },
  { year: '2025', height: 90, bg: 'linear-gradient(to top, oklch(40% 0.12 55), var(--sunset))' },
  { year: '2026', height: 96, bg: 'linear-gradient(to top, oklch(40% 0.14 30), var(--coral))' },
]

const kpis = [
  { numCls: 'warm', num: '1.48°C', label: 'Current Warming', deltaCls: 'delta-warn', delta: '+0.06 from 2025' },
  { numCls: 'blue', num: '421 ppm', label: 'CO₂ Concentration', deltaCls: 'delta-warn', delta: '+2.4 ppm/year' },
  { numCls: 'green', num: '3.4mm', label: 'Sea Level Rise / Year', deltaCls: 'delta-bad', delta: 'Accelerating' },
]

export function LiveData() {
  return (
    <section className="data-section" id="data">
      <div className="container">
        <div className="sec-header center reveal">
          <div className="sec-label purple">Live Climate Data</div>
          <h2 className="sec-title">Real-time global indicators</h2>
          <p className="sec-desc">Sourced from NASA, NOAA, and UN Climate portals.</p>
        </div>
        <div className="data-grid reveal">
          <div className="data-panel">
            <h4>Global Temperature Anomaly (°C above pre-industrial)</h4>
            <div className="bar-chart">
              {bars.map((b) => (
                <div className="bar-col" key={b.year}>
                  <div className="bar" style={{ height: `${b.height}%`, background: b.bg }} />
                  <span className="bar-label">{b.year}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="data-panel">
            <h4>Key Indicators</h4>
            <div className="kpi-stack">
              {kpis.map((k) => (
                <div className="kpi" key={k.label}>
                  <div className={`kpi-num ${k.numCls}`}>{k.num}</div>
                  <div className="kpi-label">{k.label}</div>
                  <div className={`kpi-delta ${k.deltaCls}`}>{k.delta}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
