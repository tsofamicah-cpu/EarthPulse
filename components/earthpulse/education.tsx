const modules = [
  {
    card: 'c-green',
    fill: 'fill-green',
    emoji: '🌱',
    title: 'Sustainable Agriculture',
    body: 'Regenerative farming, crop rotation, and water-efficient irrigation.',
    pct: 72,
    delay: '',
  },
  {
    card: 'c-blue',
    fill: 'fill-blue',
    emoji: '⚡',
    title: 'Renewable Energy',
    body: 'Solar, wind, hydro, and emerging clean tech transforming economies.',
    pct: 45,
    delay: 'reveal-delay-1',
  },
  {
    card: 'c-warm',
    fill: 'fill-warm',
    emoji: '💧',
    title: 'Water Conservation',
    body: 'Rainwater harvesting, greywater recycling, and watershed management.',
    pct: 88,
    delay: 'reveal-delay-2',
  },
  {
    card: 'c-coral',
    fill: 'fill-coral',
    emoji: '🌳',
    title: 'Forest Ecosystems',
    body: 'Biodiversity, carbon sequestration, and community forestry models.',
    pct: 30,
    delay: '',
  },
  {
    card: 'c-purple',
    fill: 'fill-purple',
    emoji: '🏙️',
    title: 'Urban Climate Solutions',
    body: 'Green buildings, transit, urban forests, and carbon-neutral cities.',
    pct: 18,
    delay: 'reveal-delay-1',
  },
  {
    card: 'c-blue',
    fill: 'fill-blue',
    emoji: '📊',
    title: 'Climate Data Science',
    body: 'Read climate models, interpret satellite data, understand predictions.',
    pct: 55,
    delay: 'reveal-delay-2',
  },
]

export function Education() {
  return (
    <section className="edu-section" id="learn">
      <div className="container">
        <div className="sec-header center reveal">
          <div className="sec-label warm">Learning Modules</div>
          <h2 className="sec-title">Climate education for everyone</h2>
          <p className="sec-desc">
            AI-adapted modules that adjust to your background. Track progress, earn certificates.
          </p>
        </div>
        <div className="edu-grid">
          {modules.map((m) => (
            <div className={`edu-card ${m.card} reveal ${m.delay}`} key={m.title}>
              <span className="edu-emoji" aria-hidden="true">
                {m.emoji}
              </span>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
              <div className="progress-row">
                <div className="progress-track">
                  <div className={`progress-fill ${m.fill}`} style={{ width: `${m.pct}%` }} />
                </div>
                <span className="progress-pct">{m.pct}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
