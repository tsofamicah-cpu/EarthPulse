'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type NavItem = {
  href: string
  label: string
  crumb: string
  title: string
  icon: React.ReactNode
}

const nav: NavItem[] = [
  {
    href: '/',
    label: 'Overview',
    crumb: 'Dashboard',
    title: 'Overview',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
        <path d="M9.5 21v-6h5v6" />
      </svg>
    ),
  },
  {
    href: '/map',
    label: 'Climate Map',
    crumb: 'Explore',
    title: 'Interactive Climate Map',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 4 5.8 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.8-4-9s1.5-6.5 4-9Z" />
      </svg>
    ),
  },
  {
    href: '/stories',
    label: 'Stories',
    crumb: 'Community',
    title: 'Climate Stories',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 5h16v12H8l-4 3V5Z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
  {
    href: '/learn',
    label: 'Learn',
    crumb: 'Education',
    title: 'Education Modules',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="m12 4 9 5-9 5-9-5 9-5Z" />
        <path d="M6 11v5c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5v-5" />
      </svg>
    ),
  },
  {
    href: '/challenges',
    label: 'Challenges',
    crumb: 'Take part',
    title: 'Eco Challenges',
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
    label: 'Live Data',
    crumb: 'Insights',
    title: 'Real-time Climate Data',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 20V4M4 20h16" />
        <path d="M8 16v-4M12 16V8M16 16v-6" />
      </svg>
    ),
  },
  {
    href: '/act',
    label: 'Take Action',
    crumb: 'Get involved',
    title: 'Join the Movement',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 21s-7-4.5-9.5-9A4.7 4.7 0 0 1 12 6a4.7 4.7 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z" />
      </svg>
    ),
  },
]

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const current = nav.find((n) => (n.href === '/' ? pathname === '/' : pathname.startsWith(n.href))) ?? nav[0]

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Scroll reveal, re-runs on route change
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('in')
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [pathname])

  return (
    <div className="dash">
      <aside className={`sidebar${open ? ' open' : ''}`}>
        <Link href="/" className="side-logo">
          <span className="logo-icon" aria-hidden="true" />
          EarthPulse
        </Link>
        <nav aria-label="Primary">
          <ul className="side-nav">
            {nav.map((n) => {
              const active = n.href === '/' ? pathname === '/' : pathname.startsWith(n.href)
              return (
                <li key={n.href}>
                  <Link href={n.href} className={`side-link${active ? ' active' : ''}`} aria-current={active ? 'page' : undefined}>
                    {n.icon}
                    {n.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <Link href="/act" className="side-cta">
          Join Movement
        </Link>
      </aside>

      {open && (
        <button className="sidebar-scrim show" aria-label="Close menu" onClick={() => setOpen(false)} />
      )}

      <div className="dash-body">
        <header className="dash-topbar">
          <button
            className="side-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 6h16M3 11h16M3 16h16" />
            </svg>
          </button>
          <div className="dash-title-wrap">
            <div className="crumb">{current.crumb}</div>
            <h1>{current.title}</h1>
          </div>
        </header>
        <div className="dash-content">{children}</div>
      </div>
    </div>
  )
}
