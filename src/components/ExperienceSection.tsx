import { Cloud, GraduationCap, Shield, Trophy } from 'lucide-react'
import { EXPERIENCE_ITEMS, PROFILE } from '../data/profile'
import { Reveal } from './Reveal'

export function ExperienceSection() {
  const exp = EXPERIENCE_ITEMS[0]

  return (
    <section id="experience" className="full-bleed-rule scroll-mt-16 px-5 py-10 sm:px-8">
      <Reveal>
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 className="font-serif-display text-[34px] leading-none sm:text-[40px]" style={{ color: 'var(--ink)' }}>
            Experience &amp; Honors
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.35fr_1fr] lg:items-stretch">
        {/* Left: Role + Education */}
        <Reveal delay={0.04} className="flex flex-col gap-3">
          <div
            className="flex-1 rounded-xl border p-5 backdrop-blur-md"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border"
                  style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--accent-soft)' }}
                >
                  <Shield className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold leading-tight" style={{ color: 'var(--ink)' }}>
                    {exp.role}
                  </h3>
                  <p className="font-mono-code text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    {exp.org} · {exp.location}
                  </p>
                </div>
              </div>
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono-code text-[10px]"
                style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)', color: 'var(--cyan)' }}
              >
                {exp.period}
              </span>
            </div>

            <ul className="mt-3.5 space-y-1.5">
              {exp.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-[13px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: 'var(--cyan)' }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-5 py-3.5 backdrop-blur-md"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
          >
            <div className="flex items-center gap-3">
              <GraduationCap className="h-4 w-4 shrink-0" style={{ color: 'var(--cyan)' }} />
              <div>
                <p className="text-[13.5px] font-semibold" style={{ color: 'var(--ink)' }}>
                  {PROFILE.education.degree}
                </p>
                <p className="font-mono-code text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                  {PROFILE.education.institution} · {PROFILE.education.period}
                </p>
              </div>
            </div>
            <span className="font-mono-code text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
              CGPA {PROFILE.education.cgpa}
            </span>
          </div>
        </Reveal>

        {/* Right: Verified Certifications & Awards */}
        <Reveal delay={0.08} className="flex flex-col gap-3">
          {PROFILE.certifications.map((cert, i) => (
            <div
              key={cert.title}
              className="flex-1 rounded-xl border p-4 backdrop-blur-md transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: i === 0 ? 'var(--accent-soft)' : 'var(--cyan-soft)',
                    }}
                  >
                    {i === 0 ? (
                      <Trophy className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                    ) : (
                      <Cloud className="h-4 w-4" style={{ color: 'var(--cyan)' }} />
                    )}
                  </div>
                  <div>
                    <h3 className="text-[13.5px] font-semibold leading-tight" style={{ color: 'var(--ink)' }}>
                      {cert.title}
                    </h3>
                    <p className="font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 font-mono-code text-[9.5px]"
                  style={{
                    backgroundColor: i === 0 ? 'var(--accent-soft)' : 'var(--emerald-soft)',
                    color: i === 0 ? 'var(--accent)' : 'var(--emerald)',
                  }}
                >
                  {cert.badge}
                </span>
              </div>
              <p className="mt-2 text-[12.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {cert.detail}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
