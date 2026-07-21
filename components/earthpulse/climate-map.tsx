const pins = [
  { name: 'Trans Nzoia, Kenya', cx: 500, cy: 265, glow: 'glow-green', fill: 'oklch(75% 0.2 155)' },
  { name: 'Amazon, Brazil', cx: 262, cy: 295, glow: 'glow-green', fill: 'oklch(75% 0.2 155)' },
  { name: 'Mumbai, India', cx: 638, cy: 225, glow: 'glow-blue', fill: 'oklch(70% 0.15 225)' },
  { name: 'Sahel, Africa', cx: 462, cy: 205, glow: 'glow-warm', fill: 'oklch(78% 0.16 65)' },
  { name: 'California, USA', cx: 148, cy: 148, glow: 'glow-warm', fill: 'oklch(72% 0.18 55)' },
  { name: 'Great Barrier Reef', cx: 815, cy: 325, glow: 'glow-blue', fill: 'oklch(70% 0.15 225)' },
  { name: 'Jakarta, Indonesia', cx: 732, cy: 268, glow: 'glow-blue', fill: 'oklch(70% 0.15 225)' },
  { name: 'Arctic Circle', cx: 500, cy: 40, glow: 'glow-blue', fill: 'oklch(80% 0.1 200)' },
]

const landmasses = [
  'M130,70 L210,55 L280,75 L300,115 L285,155 L250,195 L200,230 L175,215 L155,180 L140,135 Z',
  'M225,255 L265,248 L295,275 L305,315 L295,360 L275,395 L255,410 L235,385 L222,335 L215,295 Z',
  'M435,75 L500,68 L535,85 L525,115 L495,135 L460,128 L440,105 Z',
  'M435,175 L505,165 L545,195 L555,255 L545,315 L515,355 L485,365 L462,335 L442,275 L432,225 Z',
  'M545,55 L660,45 L755,65 L810,95 L795,145 L745,175 L685,185 L625,175 L575,145 L555,105 Z',
  'M625,185 L665,195 L675,235 L655,275 L625,265 L615,225 Z',
  'M705,195 L755,185 L785,205 L775,245 L745,255 L715,235 Z',
  'M755,310 L825,300 L865,330 L855,370 L815,395 L765,375 L745,345 Z',
]

const legend = [
  { color: 'oklch(75% 0.2 155)', label: 'Deforestation' },
  { color: 'oklch(70% 0.15 225)', label: 'Flooding/Ice' },
  { color: 'oklch(78% 0.16 65)', label: 'Drought/Fire' },
]

const chips = [
  { color: 'oklch(75% 0.2 155)', name: 'Trans Nzoia', detail: 'Deforestation' },
  { color: 'oklch(75% 0.2 155)', name: 'Amazon Basin', detail: 'Rainforest loss' },
  { color: 'oklch(70% 0.15 225)', name: 'Mumbai', detail: 'Sea level rise' },
  { color: 'oklch(78% 0.16 65)', name: 'Sahel Region', detail: 'Desertification' },
  { color: 'oklch(72% 0.18 55)', name: 'California', detail: 'Wildfires' },
  { color: 'oklch(70% 0.15 225)', name: 'Barrier Reef', detail: 'Coral bleaching' },
]

export function ClimateMap() {
  return (
    <section className="map-section" id="map">
      <div className="container">
        <div className="sec-header center reveal">
          <div className="sec-label green">Interactive Climate Map</div>
          <h2 className="sec-title">Explore climate challenges worldwide</h2>
          <p className="sec-desc">
            Click regions to discover local climate stories, active projects, and community-driven solutions.
          </p>
        </div>
        <div className="map-frame reveal">
          <svg className="map-canvas" viewBox="0 0 1000 500" role="img" aria-label="World map of climate hotspots">
            <defs>
              <radialGradient id="glow-green" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="oklch(62% 0.19 160)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="oklch(62% 0.19 160)" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="glow-blue" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="oklch(55% 0.16 240)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="oklch(55% 0.16 240)" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="glow-warm" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="oklch(72% 0.18 55)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="oklch(72% 0.18 55)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1000" height="500" fill="oklch(10% 0.015 200)" />
            <g stroke="oklch(100% 0 0 / 0.025)" strokeWidth="0.5">
              <line x1="0" y1="125" x2="1000" y2="125" />
              <line x1="0" y1="250" x2="1000" y2="250" />
              <line x1="0" y1="375" x2="1000" y2="375" />
              <line x1="250" y1="0" x2="250" y2="500" />
              <line x1="500" y1="0" x2="500" y2="500" />
              <line x1="750" y1="0" x2="750" y2="500" />
            </g>
            <g fill="oklch(20% 0.02 180)" stroke="oklch(30% 0.025 180)" strokeWidth="0.6">
              {landmasses.map((d, i) => (
                <path key={i} d={d} />
              ))}
            </g>
            {pins.map((p) => (
              <g className="map-pin" data-name={p.name} key={p.name}>
                <title>{p.name}</title>
                <circle className="ring" cx={p.cx} cy={p.cy} r="14" fill={`url(#${p.glow})`} />
                <circle cx={p.cx} cy={p.cy} r="5" fill={p.fill} />
              </g>
            ))}
          </svg>
          <div className="map-legend-bar">
            {legend.map((l) => (
              <div className="legend-pill" key={l.label}>
                <span style={{ background: l.color }} />
                {l.label}
              </div>
            ))}
          </div>
          <div className="map-info-panel">
            {chips.map((c) => (
              <div className="map-chip" key={c.name}>
                <div className="chip-dot" style={{ background: c.color }} />
                <div>
                  <div className="chip-name">{c.name}</div>
                  <div className="chip-detail">{c.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
