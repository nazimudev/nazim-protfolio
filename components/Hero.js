'use client'

import { useState, useEffect } from 'react'

const roles = [
  'Full-Stack Developer',
  'Java Engineer',
  'Laravel Developer',
  'React / Next.js Dev',
  'Android Developer',
  'REST API Architect',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    let timeout
    const current = roles[roleIndex]

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1))
        }, 70)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1))
        }, 35)
      } else {
        setRoleIndex((roleIndex + 1) % roles.length)
        setTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  return (
    <section id="home" className="hero-section grid-bg relative overflow-hidden">
      {/* Orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      <div className="section-container relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 py-10">
          {/* Left — text */}
          <div className="flex-1 max-w-2xl">
            {/* Badge */}
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Available for Work
            </div>

            {/* Name */}
            <h1 className="hero-title">
              <span className="text-white">Hi, I'm </span>
              <span className="gradient-text">Nazim Uddin</span>
            </h1>

            {/* Typing role */}
            <div className="hero-subtitle mb-4">
              &gt; <span style={{ color: '#22d3ee' }}>{displayed}</span>
              <span className="typing-cursor" />
            </div>

            {/* Description */}
            <p className="hero-description">
              I craft pixel-perfect, high-performance web and mobile applications.
              Specializing in end-to-end product development — from robust backends
              in Java & Laravel to modern frontends in React & Next.js.
            </p>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {['Java', 'Laravel', 'REST API', 'React', 'Next.js', 'Android'].map(tech => (
                <span key={tech} className="project-tag">{tech}</span>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 items-center">
              <a
                href="https://www.upwork.com/freelancers/~017da2e70fa01e6309"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-upwork"
              >
                <UpworkLogo />
                <span>Hire Me on Upwork</span>
              </a>

              <a href="#projects" className="btn-secondary">
                <span>View Projects</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Stats row */}
            <div className="flex gap-8 mt-10 pt-8" style={{ borderTop: '1px solid rgba(99,102,241,0.12)' }}>
              {[
                { num: '50+', label: 'Projects Done' },
                { num: '5+', label: 'Years Experience' },
                { num: '100%', label: 'Client Satisfaction' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="text-2xl font-black gradient-text-blue">{num}</div>
                  <div className="text-xs text-[#475569] font-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — code card */}
          <div className="hidden lg:flex flex-col gap-4 flex-shrink-0">
            <div className="hero-code-card">
              {/* Card header */}
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-red-400/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
                <span className="w-3 h-3 rounded-full bg-green-400/70" />
                <span className="ml-3 text-[#334155] text-xs">nazim.profile.js</span>
              </div>

              <code>
                <span className="code-line">
                  <span className="code-keyword">const </span>
                  <span className="code-property">developer</span>
                  <span className="code-bracket"> = {'{'}</span>
                </span>
                <span className="code-line pl-4">
                  <span className="code-property">  name</span>
                  <span className="code-bracket">: </span>
                  <span className="code-string">'Nazim Uddin'</span><span className="code-bracket">,</span>
                </span>
                <span className="code-line pl-4">
                  <span className="code-property">  role</span>
                  <span className="code-bracket">: </span>
                  <span className="code-string">'Full-Stack Dev'</span><span className="code-bracket">,</span>
                </span>
                <span className="code-line pl-4">
                  <span className="code-property">  stack</span>
                  <span className="code-bracket">: [</span>
                </span>
                <span className="code-line pl-8">
                  <span className="code-string">'Java'</span><span className="code-bracket">, </span>
                  <span className="code-string">'Laravel'</span><span className="code-bracket">,</span>
                </span>
                <span className="code-line pl-8">
                  <span className="code-string">'React'</span><span className="code-bracket">, </span>
                  <span className="code-string">'Next.js'</span><span className="code-bracket">,</span>
                </span>
                <span className="code-line pl-8">
                  <span className="code-string">'Android'</span><span className="code-bracket">,</span>
                </span>
                <span className="code-line pl-4">
                  <span className="code-bracket">],</span>
                </span>
                <span className="code-line pl-4">
                  <span className="code-property">  available</span>
                  <span className="code-bracket">: </span>
                  <span className="code-value">true</span><span className="code-bracket">,</span>
                </span>
                <span className="code-line pl-4">
                  <span className="code-comment">  // open to opportunities</span>
                </span>
                <span className="code-line">
                  <span className="code-bracket">{'}'}</span>
                </span>
              </code>
            </div>

            {/* Status card */}
            <div className="glass-card px-4 py-3 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
              <div>
                <div className="text-xs font-600 text-white">Open to Work</div>
                <div className="text-xs text-[#475569]">Upwork · Remote</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #030712)' }} />
    </section>
  )
}

function UpworkLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  )
}
