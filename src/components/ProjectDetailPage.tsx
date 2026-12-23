import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  GitFork,
  Github,
  Layers,
  Link2,
  Sparkles,
} from 'lucide-react'
import { PROJECTS, ProjectItem } from '../data/profile'
import { ProjectVisual } from './ProjectVisual'
import { Reveal } from './Reveal'

interface ProjectDetailPageProps {
  project: ProjectItem
  onNavigate: (to: string) => void
}

export function ProjectDetailPage({ project, onNavigate }: ProjectDetailPageProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.title = `${project.title} — Akshit Khurana`
  }, [project.title])

  const idx = PROJECTS.findIndex((p) => p.id === project.id)
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  const copyShareUrl = () => {
    const url = `${window.location.origin}/projects/${project.id}`
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {})
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <article className="px-5 py-10 sm:px-8 sm:py-12">
      <Reveal>
        {/* Breadcrumb + Share */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono-code text-[11.5px]">
            <button
              onClick={() => onNavigate('/')}
              className="transition-colors hover:text-[var(--cyan)]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Home
            </button>
            <span style={{ color: 'var(--ink-muted)' }}>/</span>
            <button
              onClick={() => onNavigate('/projects')}
              className="transition-colors hover:text-[var(--cyan)]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Projects
            </button>
            <span style={{ color: 'var(--ink-muted)' }}>/</span>
            <span style={{ color: 'var(--ink)' }}>{project.id}</span>
          </div>

          <button
            onClick={copyShareUrl}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-code text-[10.5px] transition-colors hover:border-[var(--cyan)]"
            style={{
              borderColor: copied ? 'var(--emerald)' : 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
              color: copied ? 'var(--emerald)' : 'var(--ink-secondary)',
            }}
          >
            {copied ? <Check className="h-3 w-3" /> : <Link2 className="h-3 w-3" />}
            {copied ? 'Link copied!' : 'Copy share link'}
          </button>
        </div>

        {/* Title Header */}
        <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
          <span style={{ color: 'var(--accent)' }}>CASE STUDY // {project.number}</span>
          <span style={{ color: 'var(--ink-muted)' }}>·</span>
          <span style={{ color: 'var(--cyan)' }}>{project.category}</span>
          <span style={{ color: 'var(--ink-muted)' }}>·</span>
          <span style={{ color: 'var(--ink-muted)' }}>{project.period}</span>
        </div>

        <h1 className="mt-2 font-serif-display text-[44px] leading-none sm:text-[54px]" style={{ color: 'var(--ink)' }}>
          {project.title}
        </h1>
        <p className="mt-2 text-[16px] font-medium" style={{ color: 'var(--ink-secondary)' }}>
          {project.tagline}
        </p>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:scale-[1.03]"
              style={{ background: 'linear-gradient(135deg, var(--accent), var(--cyan))' }}
            >
              <Github className="h-4 w-4" />
              View Repository
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-code text-[11px]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--emerald)' }} />
            {project.status}
          </span>
        </div>

        {/* Hero Visual */}
        <div className="mt-8 overflow-hidden rounded-2xl border p-2" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}>
          <div className="scale-100 [&>div]:h-56 sm:[&>div]:h-64">
            <ProjectVisual type={project.visualType} />
          </div>
        </div>

        {/* Narrative */}
        <div className="mt-8 max-w-[68ch] space-y-4">
          <h2 className="font-serif-display text-[30px]" style={{ color: 'var(--ink)' }}>
            Overview
          </h2>
          <p className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            {project.longDescription}
          </p>
        </div>

        {/* Architecture Flow */}
        <div className="mt-8">
          <div className="mb-3 flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            <Layers className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />
            Architecture Flow
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2.5 rounded-2xl border p-5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
            {project.architecture.map((step, i) => (
              <div key={step} className="inline-flex shrink-0 items-center gap-2">
                {i > 0 && (
                  <span className="font-mono-code text-sm" style={{ color: 'var(--accent)' }}>
                    →
                  </span>
                )}
                <span
                  className="rounded-lg border px-3 py-1.5 font-mono-code text-[12px]"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
                >
                  {step}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities */}
        <div className="mt-8">
          <h2 className="mb-3 font-serif-display text-[30px]" style={{ color: 'var(--ink)' }}>
            Key Capabilities
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.features.map((feat) => (
              <div
                key={feat}
                className="flex items-start gap-2.5 rounded-xl border p-3.5 text-[13.5px]"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)', color: 'var(--ink-secondary)' }}
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--emerald)' }} />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Highlight */}
        <div
          className="mt-8 flex items-start gap-3 rounded-2xl border p-5"
          style={{ borderColor: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }}
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <div>
            <p className="font-mono-code text-[10px] uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              Engineering Highlight
            </p>
            <p className="mt-1 text-[14.5px] leading-relaxed" style={{ color: 'var(--ink)' }}>
              {project.highlight}
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-8">
          <h2 className="mb-3 font-mono-code text-[11px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-code text-[12px]"
                style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
              >
                <GitFork className="h-3 w-3 opacity-50" style={{ color: 'var(--cyan)' }} />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Previous / Next Navigation */}
        <div className="mt-12 grid grid-cols-1 gap-3 border-t pt-8 sm:grid-cols-2" style={{ borderColor: 'var(--border)' }}>
          <button
            onClick={() => onNavigate(`/projects/${prev.id}`)}
            className="group flex flex-col items-start rounded-xl border p-4 text-left transition-colors hover:border-[var(--accent)]"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <span className="inline-flex items-center gap-1 font-mono-code text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
              <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
              Previous project
            </span>
            <span className="mt-1 text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
              {prev.title}
            </span>
            <span className="text-[12px]" style={{ color: 'var(--ink-secondary)' }}>
              {prev.tagline}
            </span>
          </button>

          <button
            onClick={() => onNavigate(`/projects/${next.id}`)}
            className="group flex flex-col items-end rounded-xl border p-4 text-right transition-colors hover:border-[var(--cyan)]"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <span className="inline-flex items-center gap-1 font-mono-code text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
              Next project
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-1 text-[15px] font-semibold" style={{ color: 'var(--ink)' }}>
              {next.title}
            </span>
            <span className="text-[12px]" style={{ color: 'var(--ink-secondary)' }}>
              {next.tagline}
            </span>
          </button>
        </div>
      </Reveal>
    </article>
  )
}
