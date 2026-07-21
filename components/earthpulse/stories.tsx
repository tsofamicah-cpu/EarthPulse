const miniStories = [
  {
    delay: 'reveal-delay-1',
    tag: { cls: 'tag-blue', label: 'Ocean' },
    title: 'Rising tides in Mumbai: coastal communities adapt',
    body: 'Fishing families build elevated platforms and restore mangrove barriers against rising seas.',
    avatar: { cls: 'avatar-blue', initials: 'RP' },
    name: 'Rajesh Patel',
    location: 'Marine Biologist, India',
  },
  {
    delay: 'reveal-delay-2',
    tag: { cls: 'tag-green', label: 'Reforestation' },
    title: 'Youth-led reforestation takes root in Borneo',
    body: 'Students planted 50,000 native trees on degraded palm oil land, restoring orangutan habitat.',
    avatar: { cls: 'avatar-warm', initials: 'LT' },
    name: 'Lina Tanaka',
    location: 'Activist, Malaysia',
  },
  {
    delay: 'reveal-delay-3',
    tag: { cls: 'tag-coral', label: 'Energy' },
    title: 'Solar microgrids lighting rural Nigeria',
    body: 'A startup brings affordable solar power to 15 off-grid villages, replacing diesel generators.',
    avatar: { cls: 'avatar-green', initials: 'CO' },
    name: 'Chidi Okonkwo',
    location: 'Engineer, Lagos',
  },
]

export function Stories() {
  return (
    <section className="stories-section" id="stories">
      <div className="container">
        <div className="sec-header reveal">
          <div className="sec-label blue">Climate Stories</div>
          <h2 className="sec-title">Voices from the frontlines</h2>
          <p className="sec-desc">Real narratives from communities facing climate change across the globe.</p>
        </div>
        <div className="stories-layout">
          <article className="story-main reveal">
            <div className="story-visual">
              <svg viewBox="0 0 80 80" fill="none" stroke="white" strokeWidth="1.5" aria-hidden="true">
                <path d="M10 60l20-25 14 18 10-14 16 21" />
                <circle cx="25" cy="22" r="7" />
              </svg>
            </div>
            <div className="story-content">
              <div className="story-tags">
                <span className="tag tag-green">Featured</span>
                <span className="tag tag-warm">Kenya</span>
              </div>
              <div className="story-date">July 15, 2026</div>
              <h3>When the rains stopped: a farmer&apos;s fight in Trans Nzoia</h3>
              <p>
                Wanjiru Muthoni has farmed maize for 30 years. In the last decade, unpredictable rainfall cut her yield
                by half. She now leads a community water harvesting project serving 200 families.
              </p>
              <div className="story-footer">
                <div className="avatar avatar-green">WM</div>
                <div>
                  <div className="author-name">Wanjiru Muthoni</div>
                  <div className="author-location">Community Leader, Trans Nzoia</div>
                </div>
              </div>
            </div>
          </article>
          <div className="stories-side">
            {miniStories.map((s) => (
              <article className={`story-mini reveal ${s.delay}`} key={s.name}>
                <div className="story-tags">
                  <span className={`tag ${s.tag.cls}`}>{s.tag.label}</span>
                </div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
                <div className="story-footer">
                  <div className={`avatar ${s.avatar.cls}`}>{s.avatar.initials}</div>
                  <div>
                    <div className="author-name">{s.name}</div>
                    <div className="author-location">{s.location}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
