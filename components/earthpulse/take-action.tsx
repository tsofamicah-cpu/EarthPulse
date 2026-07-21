'use client'

import { useState } from 'react'

const countries = ['Kenya', 'Nigeria', 'India', 'Brazil', 'Indonesia', 'United States', 'United Kingdom', 'Germany', 'Japan', 'Australia', 'Other']
const helpOptions = ['Join a climate trip', 'Online volunteer', 'Local tree planting', 'Content creation', 'Donate / Sponsor', 'Start a local chapter']
const interests = ['🌳 Tree Planting', '💧 Water', '⚡ Energy', '📚 Education', '👥 Youth', '📊 Research', '📢 Advocacy']

export function TakeAction() {
  const [selected, setSelected] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)

  const togglePill = (label: string) => {
    setSelected((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="action-section" id="action">
      <div className="container">
        <div className="sec-header center reveal">
          <div className="sec-label green">Take Action</div>
          <h2 className="sec-title">Join the global climate movement</h2>
          <p className="sec-desc">
            Sign up, volunteer, donate, or start a climate literacy project in your community.
          </p>
        </div>
        <form className="action-form reveal" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="name">Full Name</label>
              <input id="name" type="text" placeholder="Your name" required />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="you@example.com" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="country">Country</label>
              <select id="country" required defaultValue="">
                <option value="" disabled>
                  Select country
                </option>
                {countries.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="help">How can you help?</label>
              <select id="help" defaultValue="">
                <option value="" disabled>
                  Choose
                </option>
                {helpOptions.map((h) => (
                  <option key={h}>{h}</option>
                ))}
              </select>
            </div>
          </div>
          <label
            style={{
              fontSize: '0.78rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              display: 'block',
              marginTop: 8,
            }}
          >
            Interests
          </label>
          <div className="interest-pills">
            {interests.map((label) => (
              <button
                type="button"
                className={`pill${selected.includes(label) ? ' on' : ''}`}
                key={label}
                onClick={() => togglePill(label)}
                aria-pressed={selected.includes(label)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="form-field full" style={{ marginBottom: 24 }}>
            <label htmlFor="about">About you</label>
            <textarea id="about" placeholder="What drives your climate interest?" />
          </div>
          <button
            type="submit"
            className="btn btn-glow"
            style={{
              width: '100%',
              justifyContent: 'center',
              background: submitted ? 'oklch(60% 0.15 145)' : undefined,
            }}
          >
            {submitted ? (
              '✓ Welcome to EarthPulse!'
            ) : (
              <>
                Join EarthPulse
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  )
}
