import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Github, Layers, Search, Sparkles, X } from 'lucide-react'
import { PROJECTS, ProjectItem } from '../data/profile'
import { ProjectVisual } from './ProjectVisual'
import { Reveal } from './Reveal'

interface ProjectsSectionProps {
  selectedProject: ProjectItem | null
  onSelectProject: (project: ProjectItem | null) => void
  onNavigate?: (to: string) => void
  standalone?: boolean
}

const CATEGORIES = ['All', 'AI & Security', 'Offensive Sec', 'Full-Stack', 'Systems & Algos'] as const

export function ProjectsSection({
  selectedProject,
  onSelectProject,
  onNavigate,
  standalone = false,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All')
  const [search, setSearch] = useState('')

  const filtered = PROJECTS.filter((p) => {
    const matchCat = filter === 'All' || p.category === filter
    const q = search.trim().toLowerCase()
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q))
    return matchCat && matchQuery
  })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null)
    }
    if (selectedProject) {
      document.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selectedProject, onSelectProject])

  const statusColor = (status: string) => {
    if (status === 'Open Source' || status === 'Shipped') return 'var(--emerald)'
    if (status === 'Active R&D') return 'var(--accent)'
    return 'var(--cyan)'
  }

  return (
    <section id="projects" className="full-bleed-rule scroll-mt-14 px-5 py-14 sm:px-8">
      <Reveal>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 font-mono-code text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--cyan)' }}>
              02 // Project Explorer
            </p>
            <h2 className="font-serif-display text-[36px] leading-none sm:text-[42px]" style={{ color: 'var(--ink)' }}>
              Projects
            </h2>
          </div>

          {standalone ? (
            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2" style={{ color: 'var(--ink-muted)' }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects or stack..."
                className="w-full rounded-lg border py-1.5 pl-8 pr-3 font-mono-code text-[11.5px] focus:border-[var(--cyan)] focus:outline-none"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
              />
            </div>
          ) : onNavigate ? (
            <button
              onClick={() => onNavigate('/projects')}
              className="inline-flex items-center gap-1 font-mono-code text-[12px] transition-opacity hover:opacity-75"
              style={{ color: 'var(--ink-secondary)' }}
            >
              View dedicated page
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <a
              href="https://github.com/Whoisakshit"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono-code text-[12px] transition-opacity hover:opacity-75"
              style={{ color: 'var(--ink-secondary)' }}
            >
              All repositories
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </Reveal>

      {/* Filter Tabs */}
      <Reveal delay={0.05}>
        <div className="mb-6 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = filter === cat
            const count = cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="relative rounded-lg border px-3 py-1.5 font-mono-code text-[11px] transition-colors"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  color: active ? 'var(--ink)' : 'var(--ink-secondary)',
                  backgroundColor: 'transparent',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 -z-10 rounded-lg"
                    style={{ backgroundColor: 'var(--accent-soft)' }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                {cat}{' '}
                <span className="opacity-60">({count})</span>
              </button>
            )
          })}
        </div>
      </Reveal>

      {/* Hairline-Divided 2-Column Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 overflow-hidden rounded-xl border sm:grid-cols-2"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
        }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.97, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onSelectProject(project)}
              className="group flex cursor-pointer flex-col border-b p-5 transition-colors hover:bg-[var(--surface-elevated)] sm:odd:border-r"
              style={{ borderColor: 'var(--border)' }}
            >
              <ProjectVisual type={project.visualType} />

              <div className="mt-4 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                    {project.number}
                  </span>
                  <h3 className="text-[16px] font-semibold tracking-tight" style={{ color: 'var(--ink)' }}>
                    {project.title}
                  </h3>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono-code text-[9.5px]"
                  style={{
                    borderColor: 'var(--border)',
                    backgroundColor: 'var(--bg)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: statusColor(project.status) }}
                  />
                  {project.status}
                </span>
              </div>

              <p className="mt-1 text-[13px] font-medium" style={{ color: 'var(--cyan)' }}>
                {project.tagline}
              </p>

              <p className="mt-2 flex-1 text-[13px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {project.description}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 5).map((t) => (
                  <span
                    key={t}
                    className="rounded border px-1.5 py-0.5 font-mono-code text-[10px]"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div
                className="mt-4 flex items-center justify-between border-t pt-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <span
                  className="inline-flex items-center gap-1 font-mono-code text-[11px] font-medium transition-transform group-hover:translate-x-0.5"
                  style={{ color: 'var(--accent)' }}
                >
                  Inspect case study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono-code text-[10px] transition-colors hover:border-[var(--cyan)]"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--ink-secondary)',
                    }}
                    title="View GitHub repository"
                  >
                    <Github className="h-3 w-3" />
                    Code
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            onClick={() => onSelectProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} case study`}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-6 shadow-2xl"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <button
                onClick={() => onSelectProject(null)}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:border-[var(--accent)]"
                style={{
                  borderColor: 'var(--border)',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--ink)',
                }}
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="pr-10">
                <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
                  <span style={{ color: 'var(--accent)' }}>PROJECT // {selectedProject.number}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>·</span>
                  <span style={{ color: 'var(--cyan)' }}>{selectedProject.category}</span>
                  <span style={{ color: 'var(--ink-muted)' }}>·</span>
                  <span style={{ color: 'var(--ink-muted)' }}>{selectedProject.period}</span>
                </div>
                <h3 className="mt-1.5 font-serif-display text-[36px] leading-tight" style={{ color: 'var(--ink)' }}>
                  {selectedProject.title}
                </h3>
                <p className="text-[14px] font-medium" style={{ color: 'var(--ink-secondary)' }}>
                  {selectedProject.tagline}
                </p>
              </div>

              <div className="mt-5">
                <ProjectVisual type={selectedProject.visualType} />
              </div>

              <p className="mt-5 text-[14px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {selectedProject.longDescription}
              </p>

              {/* Architecture Pipeline */}
              <div className="mt-5">
                <div className="mb-2 flex items-center gap-1.5 font-mono-code text-[10.5px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  <Layers className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />
                  System Flow
                </div>
                <div className="flex flex-wrap items-center gap-y-2 gap-x-1.5">
                  {selectedProject.architecture.map((step, i) => (
                    <div key={step} className="inline-flex shrink-0 items-center gap-1.5">
                      {i > 0 && (
                        <span className="font-mono-code text-xs" style={{ color: 'var(--accent)' }}>
                          →
                        </span>
                      )}
                      <span
                        className="rounded-md border px-2.5 py-1 font-mono-code text-[11px]"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: 'var(--bg)',
                          color: 'var(--ink)',
                        }}
                      >
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features */}
              <div className="mt-5">
                <h4 className="mb-2.5 font-mono-code text-[10.5px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  Key Capabilities
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-[13.5px]" style={{ color: 'var(--ink-secondary)' }}>
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--emerald)' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Highlight Quote */}
              <div
                className="mt-5 flex items-start gap-2.5 rounded-xl border p-3.5"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--accent-soft)',
                }}
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <p className="text-[13px] leading-relaxed" style={{ color: 'var(--ink)' }}>
                  {selectedProject.highlight}
                </p>
              </div>

              {/* Tech Stack + Actions */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border px-2 py-0.5 font-mono-code text-[10.5px]"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--bg)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {onNavigate && (
                    <button
                      onClick={() => {
                        const target = `/projects/${selectedProject.id}`
                        onSelectProject(null)
                        onNavigate(target)
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 font-mono-code text-[11px] font-medium transition-colors hover:border-[var(--cyan)]"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--bg)',
                        color: 'var(--cyan)',
                      }}
                    >
                      Open full page
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                  {selectedProject.github ? (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-mono-code text-[11.5px] font-medium text-white transition-transform hover:scale-102"
                      style={{ background: 'linear-gradient(135deg, var(--accent), var(--cyan))' }}
                    >
                      <Github className="h-3.5 w-3.5" />
                      View on GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono-code text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      Active research build
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
