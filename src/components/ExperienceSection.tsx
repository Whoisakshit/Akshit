import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Award,
  ChevronDown,
  Cpu,
  ExternalLink,
  Shield,
  Terminal,
  Trophy,
  Cloud,
} from 'lucide-react'
import { EXPERIENCE_ITEMS, PROFILE } from '../data/profile'
import { Reveal } from './Reveal'

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string>(EXPERIENCE_ITEMS[0].id)

  const iconFor = (kind: string) => {
    if (kind === 'leadership') return <Shield className="h-4 w-4" style={{ color: 'var(--accent)' }} />
    if (kind === 'ai') return <Terminal className="h-4 w-4" style={{ color: 'var(--cyan)' }} />
    if (kind === 'research') return <Cpu className="h-4 w-4" style={{ color: '#c084fc' }} />
    return <Award className="h-4 w-4" style={{ color: 'var(--emerald)' }} />
  }

  return (
    <section id="experience" className="full-bleed-rule scroll-mt-14 px-5 py-14 sm:px-8">
      <Reveal>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="mb-1 font-mono-code text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
              01 // Experience &amp; Proof
            </p>
            <h2 className="font-serif-display text-[36px] leading-none sm:text-[42px]" style={{ color: 'var(--ink)' }}>
              Experience
            </h2>
          </div>
          <span className="font-mono-code text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            click row to expand
          </span>
        </div>
      </Reveal>

      {/* Desktop 2-column split: Experience Accordion + Verified Credentials */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.55fr_1fr] lg:items-start">
      {/* Accordion Rows */}
      <Reveal delay={0.05}>
        <div className="overflow-hidden rounded-xl border backdrop-blur-md" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id
            return (
              <div
                key={item.id}
                className={idx !== 0 ? 'border-t' : ''}
                style={{ borderColor: 'var(--border)' }}
              >
                <button
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="group flex w-full items-start gap-3.5 px-4 py-4 text-left transition-colors sm:px-5"
                  style={{
                    backgroundColor: isOpen ? 'var(--surface-elevated)' : 'transparent',
                  }}
                >
                  <div
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-105"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg)',
                    }}
                  >
                    {iconFor(item.kind)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="font-mono-code text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {item.org}
                      </span>
                      <span
                        className="rounded px-1.5 py-0.5 font-mono-code text-[10px]"
                        style={{
                          backgroundColor: isOpen ? 'var(--accent-soft)' : 'var(--surface-elevated)',
                          color: isOpen ? 'var(--accent)' : 'var(--ink-secondary)',
                        }}
                      >
                        {item.tag}
                      </span>
                      <span className="font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-[14.5px] font-medium leading-snug sm:text-[15px]" style={{ color: 'var(--ink)' }}>
                      {item.headline}
                    </p>
                  </div>

                  <ChevronDown
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    style={{ color: isOpen ? 'var(--accent)' : 'var(--ink-muted)' }}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div
                        className="border-t px-4 pb-5 pt-3.5 sm:px-5 sm:pl-16"
                        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface-elevated)' }}
                      >
                        <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                          {item.summary}
                        </p>

                        <ul className="mt-3 space-y-1.5">
                          {item.highlights.map((bullet, bi) => (
                            <li
                              key={bi}
                              className="flex items-start gap-2 text-[13px] leading-relaxed"
                              style={{ color: 'var(--ink-secondary)' }}
                            >
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: 'var(--cyan)' }} />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {item.tech.map((t) => (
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

                          {item.link && (
                            <a
                              href={item.link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-mono-code text-[11px] underline underline-offset-4 transition-colors hover:opacity-80"
                              style={{ color: 'var(--cyan)' }}
                            >
                              {item.link.label}
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </Reveal>

      {/* Verified Certifications & Achievements */}
      <Reveal delay={0.1}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {PROFILE.certifications.map((cert, i) => (
            <div
              key={cert.title}
              className="group relative overflow-hidden rounded-xl border p-4 backdrop-blur-md transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: i === 0 ? 'var(--cyan-soft)' : 'var(--accent-soft)',
                    }}
                  >
                    {i === 0 ? (
                      <Cloud className="h-4 w-4" style={{ color: 'var(--cyan)' }} />
                    ) : (
                      <Trophy className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    )}
                  </div>
                  <div>
                    <h3 className="text-[13.5px] font-semibold leading-tight" style={{ color: 'var(--ink)' }}>
                      {cert.title}
                    </h3>
                    <p className="font-mono-code text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 font-mono-code text-[9.5px]"
                  style={{
                    backgroundColor: i === 0 ? 'var(--emerald-soft)' : 'var(--accent-soft)',
                    color: i === 0 ? 'var(--emerald)' : 'var(--accent)',
                  }}
                >
                  {cert.badge}
                </span>
              </div>
              <p className="mt-2.5 text-[12.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {cert.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
      </div>
    </section>
  )
}
