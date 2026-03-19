"use client";

import { useEffect, useRef } from "react";

const skillCategories = [
  {
    category: "Backend",
    color: "#6366f1",
    skills: [
      {
        name: "Java",
        icon: "☕",
        level: 80,
        desc: "Spring Boot, Hibernate, JPA",
      },
      {
        name: "Laravel",
        icon: "🔴",
        level: 90,
        desc: "PHP Framework, REST APIs",
      },
      {
        name: "REST API",
        icon: "🔌",
        level: 92,
        desc: "Design, Auth, Documentation",
      },
      {
        name: "MySQL / PostgreSQL",
        icon: "🗄️",
        level: 85,
        desc: "Schema design, optimization",
      },
    ],
  },
  {
    category: "Frontend",
    color: "#22d3ee",
    skills: [
      { name: "React", icon: "⚛️", level: 88, desc: "Hooks, Context, Redux" },
      { name: "Next.js", icon: "▲", level: 85, desc: "App Router, SSR, SSG" },
      {
        name: "Tailwind CSS",
        icon: "🎨",
        level: 90,
        desc: "Responsive UI, animations",
      },
      {
        name: "JavaScript",
        icon: "🟡",
        level: 88,
        desc: "ES6+, TypeScript basics",
      },
    ],
  },
  {
    category: "Mobile & DevOps",
    color: "#a855f7",
    skills: [
      {
        name: "Android",
        icon: "🤖",
        level: 82,
        desc: "Kotlin, Jetpack Compose",
      },
      {
        name: "Git / GitHub",
        icon: "🐙",
        level: 90,
        desc: "Version control, CI/CD",
      },
      {
        name: "Docker",
        icon: "🐳",
        level: 75,
        desc: "Containerization, compose",
      },
      {
        name: "Firebase",
        icon: "🔥",
        level: 80,
        desc: "Auth, Firestore, Storage",
      },
    ],
  },
];

const techBadges = [
  { name: "Java", icon: "☕", color: "#f97316", bg: "rgba(249,115,22,0.1)" },
  { name: "Laravel", icon: "🔴", color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
  { name: "React", icon: "⚛️", color: "#22d3ee", bg: "rgba(34,211,238,0.1)" },
  {
    name: "Next.js",
    icon: "▲",
    color: "#f1f5f9",
    bg: "rgba(241,245,249,0.08)",
  },
  { name: "Android", icon: "🤖", color: "#4ade80", bg: "rgba(74,222,128,0.1)" },
  {
    name: "REST API",
    icon: "🔌",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.1)",
  },
  { name: "MySQL", icon: "🗄️", color: "#60a5fa", bg: "rgba(96,165,250,0.1)" },
  { name: "Docker", icon: "🐳", color: "#38bdf8", bg: "rgba(56,189,248,0.1)" },
  { name: "Git", icon: "🐙", color: "#f97316", bg: "rgba(249,115,22,0.1)" },
  {
    name: "Firebase",
    icon: "🔥",
    color: "#fbbf24",
    bg: "rgba(251,191,36,0.1)",
  },
  {
    name: "Tailwind",
    icon: "🎨",
    color: "#22d3ee",
    bg: "rgba(34,211,238,0.1)",
  },
  { name: "PHP", icon: "🐘", color: "#818cf8", bg: "rgba(129,140,248,0.1)" },
];

export default function Skills() {
  const progressRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target.querySelector(".progress-bar-fill");
            if (fill) {
              setTimeout(() => {
                fill.style.width = fill.dataset.width;
              }, 200);
            }
          }
        });
      },
      { threshold: 0.3 },
    );

    progressRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section-padding relative">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label justify-center reveal">
            <span>My Expertise</span>
          </div>
          <h2 className="section-title text-white reveal reveal-delay-1">
            Skills &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-description mx-auto text-center reveal reveal-delay-2">
            A battle-tested toolkit for building full-stack products — from
            scalable APIs to pixel-perfect UIs and robust mobile apps.
          </p>
        </div>

        {/* Tech badge grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-16 reveal">
          {techBadges.map(({ name, icon, color, bg }) => (
            <div
              key={name}
              className="skill-badge"
              style={{ "--hover-color": color }}
            >
              <div className="skill-icon" style={{ background: bg }}>
                <span style={{ fontSize: "1.5rem" }}>{icon}</span>
              </div>
              <span className="skill-name" style={{ color: "#94a3b8" }}>
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Skill bars by category */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map(({ category, color, skills }, catIdx) => (
            <div
              key={category}
              className={`glass-card p-6 reveal reveal-delay-${catIdx + 1}`}
            >
              {/* Category header */}
              <div className="flex items-center gap-2 mb-6">
                <div
                  className="w-2 h-6 rounded-full"
                  style={{ background: color }}
                />
                <h3
                  className="font-700 text-white text-sm tracking-wide"
                  style={{ fontWeight: 700 }}
                >
                  {category}
                </h3>
              </div>

              <div className="space-y-5">
                {skills.map(({ name, icon, level, desc }, skillIdx) => (
                  <div
                    key={name}
                    ref={(el) =>
                      (progressRefs.current[catIdx * 4 + skillIdx] = el)
                    }
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{icon}</span>
                        <span
                          className="text-sm font-500 text-[#e2e8f0]"
                          style={{ fontWeight: 500 }}
                        >
                          {name}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-[#475569]">
                        {level}%
                      </span>
                    </div>
                    <div className="progress-bar-container">
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: "0%",
                          background: `linear-gradient(90deg, ${color}, ${color}aa)`,
                        }}
                        data-width={`${level}%`}
                      />
                    </div>
                    <p className="text-xs text-[#334155] mt-1">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* AWS / Cloud Section */}
        <div className="mt-12">
          <div className="glass-card p-8 reveal reveal-delay-3">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-8 rounded-full bg-orange-400" />
              <h3 className="text-white text-lg font-bold tracking-wide">
                AWS & Cloud Engineering
              </h3>
            </div>

            {/* Content */}
            <p className="text-[#94a3b8] text-sm leading-relaxed mb-6">
              Experience in building and deploying scalable cloud infrastructure using AWS services.
              Skilled in designing secure, high-availability systems and optimizing performance
              for production environments.
            </p>

            {/* AWS Skills Grid */}
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-white text-sm font-semibold mb-1">EC2</h4>
                <p className="text-xs text-[#64748b]">
                  Instance setup, deployment, scaling
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-white text-sm font-semibold mb-1">S3</h4>
                <p className="text-xs text-[#64748b]">
                  Storage, static hosting, backup
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-white text-sm font-semibold mb-1">IAM</h4>
                <p className="text-xs text-[#64748b]">
                  Roles, permissions, security
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-white text-sm font-semibold mb-1">RDS</h4>
                <p className="text-xs text-[#64748b]">
                  Managed databases, scaling
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-white text-sm font-semibold mb-1">
                  CloudFront
                </h4>
                <p className="text-xs text-[#64748b]">
                  CDN, performance optimization
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-white text-sm font-semibold mb-1">CI/CD</h4>
                <p className="text-xs text-[#64748b]">
                  GitHub Actions, deployment pipelines
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 text-xs text-[#475569]">
              Focused on building scalable, secure, and production-ready cloud
              systems.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
