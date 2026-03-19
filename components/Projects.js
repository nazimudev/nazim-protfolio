'use client'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-featured online store with Laravel backend, React frontend, Stripe payments, real-time inventory, and admin dashboard.',
    image: null,
    emoji: '🛒',
    gradient: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))',
    tags: ['Laravel', 'React', 'MySQL', 'Stripe'],
    color: '#6366f1',
    link: '#',
    featured: true,
  },
  {
    title: 'Java Spring REST API',
    description: 'Microservices architecture with Spring Boot, JWT auth, Redis caching, Swagger docs, and 99.9% uptime SLA.',
    image: null,
    emoji: '⚙️',
    gradient: 'linear-gradient(135deg, rgba(249,115,22,0.2), rgba(234,179,8,0.2))',
    tags: ['Java', 'Spring Boot', 'Redis', 'JWT'],
    color: '#f97316',
    link: '#',
    featured: true,
  },
  {
    title: 'Healthcare Android App',
    description: 'Patient management app with appointment scheduling, medical records, push notifications and Firebase sync.',
    image: null,
    emoji: '🏥',
    gradient: 'linear-gradient(135deg, rgba(74,222,128,0.2), rgba(34,211,238,0.2))',
    tags: ['Android', 'Kotlin', 'Firebase', 'REST API'],
    color: '#4ade80',
    link: '#',
    featured: false,
  },
  {
    title: 'SaaS Dashboard (Next.js)',
    description: 'Multi-tenant SaaS platform with Next.js App Router, role-based auth, analytics, and subscription management.',
    image: null,
    emoji: '📊',
    gradient: 'linear-gradient(135deg, rgba(34,211,238,0.2), rgba(99,102,241,0.2))',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Stripe'],
    color: '#22d3ee',
    link: '#',
    featured: false,
  },
  {
    title: 'Real Estate Web Platform',
    description: 'Property listing platform with advanced search, map integration, virtual tours, and Laravel admin panel.',
    image: null,
    emoji: '🏠',
    gradient: 'linear-gradient(135deg, rgba(168,85,247,0.2), rgba(236,72,153,0.2))',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Maps API'],
    color: '#a855f7',
    link: '#',
    featured: false,
  },
  {
    title: 'Inventory Management System',
    description: 'Enterprise inventory system with barcode scanning, stock alerts, multi-warehouse, and detailed reporting.',
    image: null,
    emoji: '📦',
    gradient: 'linear-gradient(135deg, rgba(251,191,36,0.2), rgba(249,115,22,0.2))',
    tags: ['Java', 'Spring', 'React', 'PostgreSQL'],
    color: '#fbbf24',
    link: '#',
    featured: false,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="gradient-divider" />
      <div className="section-container py-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="section-label reveal">My Work</div>
            <h2 className="section-title text-white reveal reveal-delay-1">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-description reveal reveal-delay-2">
              A selection of projects that showcase my range across backend, frontend, and mobile.
            </p>
          </div>
          <a
            href="https://www.upwork.com/freelancers/~017da2e70fa01e6309"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary reveal reveal-delay-3 whitespace-nowrap self-start md:self-auto"
          >
            <span>See All on Upwork</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} delay={idx % 3 + 1} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14 reveal">
          <p className="text-[#64748b] mb-4 text-sm">
            Want to see more? All my work is available on Upwork.
          </p>
          <a
            href="https://www.upwork.com/freelancers/~017da2e70fa01e6309"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-upwork inline-flex"
          >
            <UpworkIcon />
            View Full Portfolio on Upwork
          </a>
        </div>
      </div>
      <div className="gradient-divider" />
    </section>
  )
}

function ProjectCard({ project, delay }) {
  const { title, description, emoji, gradient, tags, color, link, featured } = project

  return (
    <div className={`project-card reveal reveal-delay-${delay}`}>
      {featured && (
        <div
          className="absolute top-4 right-4 z-10 text-xs font-700 px-2.5 py-1 rounded-full"
          style={{
            background: 'rgba(99,102,241,0.2)',
            border: '1px solid rgba(99,102,241,0.4)',
            color: '#818cf8',
            fontWeight: 700,
            zIndex: 10,
          }}
        >
          Featured
        </div>
      )}

      {/* Project visual */}
      <div className="project-image-wrapper">
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ background: gradient }}
        >
          <span style={{ fontSize: '4rem', filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.4))' }}>
            {emoji}
          </span>
        </div>

        <div className="project-overlay">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-600 text-white"
            style={{
              background: 'rgba(3,7,18,0.8)',
              border: '1px solid rgba(99,102,241,0.4)',
              backdropFilter: 'blur(8px)',
              fontWeight: 600,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
              <path d="M15 3h6v6M10 14L21 3" />
            </svg>
            View Project
          </a>
        </div>
      </div>

      {/* Card content */}
      <div className="p-5">
        <h3 className="font-700 text-white text-base mb-2 leading-tight" style={{ fontWeight: 700 }}>
          {title}
        </h3>
        <p className="text-xs text-[#64748b] leading-relaxed mb-4">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {tags.map(tag => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function UpworkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white" className="flex-shrink-0">
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.546-1.405 0-2.543-1.14-2.543-2.546V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  )
}
