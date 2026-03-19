'use client'
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="gradient-divider" />

      <div className="section-container py-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left — visual */}
          <div className="flex-1 flex flex-col items-center gap-6">
            {/* Avatar placeholder */}
            <div className="about-image-frame">
              <div
                className="w-64 h-64 lg:w-80 lg:h-80 rounded-3xl flex items-center justify-center relative overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(168,85,247,0.15) 50%, rgba(34,211,238,0.1) 100%)',
                  border: '1px solid rgba(99,102,241,0.2)',
                }}
              >
                {/* Initials avatar */}
                <div className="flex flex-col items-center gap-2">
                  <Image
                    src="/nazimu.jpg"   // 👉 public folder e image rakhba
                    alt="Nazim Uddin"
                    fill
                    className="object-cover rounded-3xl"
                  />
                  <span
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 
                   text-xs font-mono text-white bg-black/60 px-2 py-1 rounded-lg
                   animate-pulse"
                  >
                    @nazim_dev
                  </span>
                </div>

                {/* Decorative circles */}
                <div className="decorative-circle-1"
                  style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }} />
                <div className="decorative-circle-2"
                  style={{ background: 'radial-gradient(circle, #22d3ee, transparent)' }} />
              </div>
            </div>

            {/* Stats grid */}
            <div
              className="grid grid-cols-3 gap-px w-full max-w-xs rounded-2xl overflow-hidden"
              style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.2)' }}
            >
              {[
                { num: '50+', label: 'Projects' },
                { num: '5+', label: 'Years' },
                { num: '100%', label: 'Satisfaction' },
              ].map(({ num, label }) => (
                <div
                  key={label}
                  className="about-stat"
                  style={{ background: 'rgba(3,7,18,0.8)' }}
                >
                  <div className="about-stat-number gradient-text">{num}</div>
                  <div className="about-stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — content */}
          <div className="flex-1 max-w-xl">
            <div className="section-label reveal">About Me</div>

            <h2 className="section-title text-white reveal reveal-delay-1">
              Crafting Digital Experiences<br />
              <span className="gradient-text">with Precision</span>
            </h2>

            <p className="section-description mb-5 reveal reveal-delay-2">
              I'm a passionate full-stack developer with over 5 years of hands-on experience
              building scalable, production-ready applications. My expertise spans the entire
              development lifecycle — from architecting robust backends to delivering polished,
              performant frontends.
            </p>

            <p className="section-description mb-8 reveal reveal-delay-3">
              I thrive at the intersection of clean code and great design. Whether it's a complex
              REST API, an enterprise Java application, a Laravel-powered web platform, or a
              cross-platform Android app — I bring the same relentless attention to quality and
              user experience to every project.
            </p>

            {/* Highlights */}
            <div className="space-y-3 mb-8 reveal reveal-delay-4">
              {[
                { icon: '⚡', text: 'End-to-end product development from idea to deployment' },
                { icon: '🎯', text: 'Focus on clean architecture, scalability & performance' },
                { icon: '🤝', text: 'Clear communication & on-time delivery, always' },
                { icon: '🌍', text: 'Remote-first, available globally via Upwork' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <span className="text-lg flex-shrink-0 mt-0.5">{icon}</span>
                  <span className="text-sm text-[#94a3b8] leading-relaxed">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 reveal reveal-delay-5">
              <a href="#contact" className="btn-primary">
                <span>Get In Touch</span>
              </a>
              <a href="#projects" className="btn-secondary">
                <span>My Work</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="gradient-divider" />
    </section>
  )
}
