import Link from 'next/link'

const metrics = [
  { value: '47', label: 'Countries' },
  { value: '1,240+', label: 'Climate Stories' },
  { value: '28K', label: 'Active Learners' },
  { value: '156K', label: 'Trees Planted' },
]

const cards = [
  {
    href: '/map',
    title: 'Climate Map',
    desc: 'Explore climate hotspots and community projects worldwide.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 4 5.8 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.8-4-9s1.5-6.5 4-9Z" />
      </svg>
    ),
  },
  {
    href: '/stories',
    title: 'Stories',
    desc: 'Real voices from communities on the climate frontline.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 5h16v12H8l-4 3V5Z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
  {
    href: '/learn',
    title: 'Learn',
    desc: 'Bite-sized modules to build your climate literacy.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="m12 4 9 5-9 5-9-5 9-5Z" />
        <path d="M6 11v5c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5v-5" />
      </svg>
    ),
  },
  {
    href: '/challenges',
    title: 'Challenges',
    desc: 'Earn points, take action, and climb the leaderboard.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M8 4h8v3a4 4 0 0 1-8 0V4Z" />
        <path d="M8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3" />
        <path d="M12 11v4M9 20h6M10 15h4l1 5H9l1-5Z" />
      </svg>
    ),
  },
  {
    href: '/data',
    title: 'Live Data',
    desc: 'Track real-time global climate indicators and trends.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 20V4M4 20h16" />
        <path d="M8 16v-4M12 16V8M16 16v-6" />
      </svg>
    ),
  },
  {
    href: '/act',
    title: 'Take Action',
    desc: 'Volunteer, donate, or start a chapter in your community.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 21s-7-4.5-9.5-9A4.7 4.7 0 0 1 12 6a4.7 4.7 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z" />
      </svg>
    ),
  },
]

export function Overview() {
  return (
    <div className="overview">
      <section className="ov-welcome reveal" style={{ padding: 40 }}>
        <div className="hero-badge">
          <span className="badge-dot" aria-hidden="true" />
          Global Platform
        </div>
        <h2>Climate literacy for every community on Earth</h2>
        <p>
          Real stories, real data, real action. Connecting communities worldwide through education, technology, and
          measurable environmental impact.
        </p>
        <div className="hero-btns">
          <Link href="/learn" className="btn btn-glow">
            Start Learning
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
          <Link href="/map" className="btn btn-glass">
            Explore Map
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="8" cy="8" r="6" />
              <path d="M3 8h10M8 3c1.5 1.5 2.5 3.5 2.5 5s-1 3.5-2.5 5" />
            </svg>
          </Link>
        </div>
      </section>

      <div className="ov-metrics reveal">
        {metrics.map((m) => (
          <div className="ov-metric" key={m.label}>
            <div className="metric-value">{m.value}</div>
            <div className="metric-label">{m.label}</div>
          </div>
        ))}
      </div>

      <h3 className="ov-grid-title">Explore the platform</h3>
      <div className="ov-cards">
        {cards.map((c) => (
          <Link href={c.href} className="ov-card reveal" key={c.href}>
            <div className="ov-card-icon" aria-hidden="true">
              {c.icon}
            </div>
            <h4>{c.title}</h4>
            <p>{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
