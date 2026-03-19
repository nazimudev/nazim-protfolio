'use client'

import { useState, useEffect } from 'react'

export default function Footer() {
  const [isDark, setIsDark] = useState(true)
  const [year, setYear] = useState(null)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  const toggleDark = () => {
    const next = !isDark
    setIsDark(next)
    if (next) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <footer className="footer relative z-10">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + copyright */}
          <div className="flex items-center gap-4">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-xs"
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
            >
              NU
            </div>
            <span className="text-xs text-[#334155]" suppressHydrationWarning>
              © {year ?? ''} Nazim Uddin. All rights reserved.
            </span>
          </div>

          {/* Center — links */}
          <div className="flex items-center gap-6">
            {['About', 'Skills', 'Projects', 'Contact'].map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs text-[#334155] hover:text-[#94a3b8] transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Right — socials + toggle */}
          <div className="flex items-center gap-3">
            {[
              {
                href: 'https://www.upwork.com/freelancers/~017da2e70fa01e6309',
                label: 'Upwork',
                icon: (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
                  </svg>
                ),
              },
              {
                href: 'https://github.com/nazimudev',
                label: 'GitHub',
                icon: (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                ),
              },
              {
                href: 'https://www.linkedin.com/in/nazimudev/',
                label: 'LinkedIn',
                icon: (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                ),
              },
            ].map(({ href, label, icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="social-link" aria-label={label}>
                {icon}
              </a>
            ))}

            <button
              onClick={toggleDark}
              className={`dark-toggle ${isDark ? 'active' : ''}`}
              aria-label="Toggle dark mode"
            >
              <div className="dark-toggle-thumb" />
            </button>
          </div>
        </div>

        {/* Bottom note */}
        <div className="text-center mt-6 pt-6" style={{ borderTop: '1px solid rgba(99,102,241,0.08)' }}>
          <p className="text-xs text-[#1e293b]">
            {'Built with '}
            <span className="gradient-text font-500" style={{ fontWeight: 500 }}>Next.js</span>
            {' & '}
            <span className="gradient-text font-500" style={{ fontWeight: 500 }}>Tailwind CSS</span>
            {' — Designed & developed by Nazim Uddin'}
          </p>
        </div>
      </div>
    </footer>
  )
}
