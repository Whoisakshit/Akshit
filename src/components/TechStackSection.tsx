import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS, ProjectItem, SKILL_CATEGORIES, SkillCategory, SKILLS } from '../data/profile'
import { Reveal } from './Reveal'

interface TechStackSectionProps {
  onOpenProject: (project: ProjectItem) => void
}

export function TechStackSection({ onOpenProject }: TechStackSectionProps) {
  const [active, setActive] = useState<SkillCategory>('All')

  const filtered = active === 'All' ? SKILLS : SKILLS.filter((s) => s.category === active)

  return (
    <section id="skills" className="full-bleed-rule scroll-mt-16 px-5 py-10 sm:px-8">
      <Reveal>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-serif-display text-[34px] leading-none sm:text-[40px]" style={{ color: 'var(--ink)' }}>
            Tech Stack
          </h2>
          <span className="font-mono-code text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
            click linked skills for proof ↗
          </span>
        </div>
      </Reveal>

      {/* Category Filter Tabs */}
      <Reveal delay={0.04}>
        <div className="mb-5 flex flex-wrap gap-1.5">
          {SKILL_CATEGORIES.map((cat) => {
            const isSelected = active === cat
            const count = cat === 'All' ? SKILLS.length : SKILLS.filter((s) => s.category === cat).length
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="relative rounded-lg border px-3 py-1.5 font-mono-code text-[11px] transition-colors"
                style={{
                  borderColor: isSelected ? 'var(--cyan)' : 'var(--border)',
                  color: isSelected ? 'var(--ink)' : 'var(--ink-secondary)',
                }}
              >
                {isSelected && (
                  <motion.span
                    layoutId="skill-tab-bg"
                    className="absolute inset-0 -z-10 rounded-lg"
                    style={{ backgroundColor: 'var(--cyan-soft)' }}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                {cat} <span className="opacity-60">({count})</span>
              </button>
            )
          })}
        </div>
      </Reveal>

      {/* Skill Pill Cloud */}
      <motion.div layout className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((skill, idx) => {
            const linked = skill.projectLink
              ? PROJECTS.find((p) => p.id === skill.projectLink)
              : undefined

            return (
              <motion.button
                layout
                key={skill.name}
                type="button"
                initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.015, 0.22) }}
                onClick={() => linked && onOpenProject(linked)}
                className={`group inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[12.5px] font-medium transition-all ${
                  linked ? 'cursor-pointer hover:-translate-y-0.5 hover:border-[var(--accent)]' : 'cursor-default'
                }`}
                style={{
                  borderColor: skill.highlight ? 'var(--border-strong)' : 'var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--ink)',
                }}
                title={linked ? `Used in ${linked.title} — click to inspect` : skill.category}
              >
                <span
                  className="flex h-5 w-5 items-center justify-center rounded font-mono-code text-[8.5px] font-semibold"
                  style={{
                    backgroundColor: skill.highlight ? 'var(--accent-soft)' : 'var(--surface-elevated)',
                    color: skill.highlight ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {skill.icon}
                </span>
                <span className={linked ? 'underline decoration-dotted underline-offset-4' : ''}>
                  {skill.name}
                </span>
                {linked && (
                  <ArrowUpRight className="h-3 w-3 opacity-45 transition-opacity group-hover:opacity-100" style={{ color: 'var(--cyan)' }} />
                )}
              </motion.button>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
