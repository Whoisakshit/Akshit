import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { PROFILE } from '../data/profile'
import { DeskBuddy } from './DeskBuddy'
import { Reveal } from './Reveal'

interface ContactSectionProps {
  onOpenResume: () => void
  onCopyEmail: () => void
  emailCopied: boolean
}

export function ContactSection({
  onOpenResume,
  onCopyEmail,
  emailCopied,
}: ContactSectionProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`)
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="full-bleed-rule scroll-mt-14 px-5 pb-16 pt-14 sm:px-8">
      <Reveal>
        <div className="mb-6">
          <p className="mb-1 font-mono-code text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
            06 // Transmit Signal
          </p>
          <h2 className="font-serif-display text-[36px] leading-none sm:text-[42px]" style={{ color: 'var(--ink)' }}>
            Contact
          </h2>
        </div>
      </Reveal>

      {/* 5-Column Equal-Width Hairline Strip */}
      <Reveal delay={0.04}>
        <div
          className="grid grid-cols-2 overflow-hidden rounded-xl border sm:grid-cols-5"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          {[
            { label: 'GitHub', href: PROFILE.contact.github, icon: <Github className="h-4 w-4" />, external: true },
            { label: 'LinkedIn', href: PROFILE.contact.linkedin, icon: <Linkedin className="h-4 w-4" />, external: true },
            { label: 'Email', href: `mailto:${PROFILE.contact.email}`, icon: <Mail className="h-4 w-4" />, external: false },
            { label: 'Phone', href: `tel:${PROFILE.contact.phone}`, icon: <Phone className="h-4 w-4" />, external: false },
          ].map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className={`group flex items-center justify-between gap-2 px-4 py-3.5 text-[13px] font-medium transition-colors hover:bg-[var(--surface-elevated)] ${
                idx < 4 ? 'border-b sm:border-b-0 sm:border-r' : ''
              } ${idx % 2 === 0 ? 'border-r sm:border-r' : ''}`}
              style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
            >
              <span className="inline-flex items-center gap-2">
                <span style={{ color: 'var(--cyan)' }}>{item.icon}</span>
                {item.label}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </a>
          ))}

          <button
            onClick={onOpenResume}
            className="group col-span-2 flex items-center justify-between gap-2 px-4 py-3.5 text-[13px] font-medium transition-colors hover:bg-[var(--surface-elevated)] sm:col-span-1"
            style={{ color: 'var(--ink)' }}
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4" style={{ color: 'var(--accent)' }} />
              Resume
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </button>
        </div>
      </Reveal>

      {/* Terminal-inspired message composer */}
      <Reveal delay={0.08}>
        <form
          onSubmit={handleSubmit}
          className="mt-5 rounded-2xl border p-5 backdrop-blur-md sm:p-6"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px]" style={{ color: 'var(--ink-muted)' }}>
              <span style={{ color: 'var(--accent)' }}>$</span> compose --to {PROFILE.contact.email}
            </span>
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-code text-[10.5px] transition-colors hover:border-[var(--cyan)]"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg)',
                color: emailCopied ? 'var(--emerald)' : 'var(--ink-secondary)',
              }}
            >
              {emailCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {emailCopied ? 'Copied email!' : 'Copy email'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="rounded-lg border px-3.5 py-2.5 text-[13.5px] transition-colors focus:border-[var(--accent)] focus:outline-none"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg)',
                color: 'var(--ink)',
              }}
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="rounded-lg border px-3.5 py-2.5 text-[13.5px] transition-colors focus:border-[var(--accent)] focus:outline-none"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--bg)',
                color: 'var(--ink)',
              }}
            />
          </div>

          <textarea
            required
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about the internship, research idea, or collaboration..."
            className="mt-3 w-full resize-none rounded-lg border px-3.5 py-2.5 text-[13.5px] transition-colors focus:border-[var(--accent)] focus:outline-none"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--bg)',
              color: 'var(--ink)',
            }}
          />

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-code text-[10.5px]" style={{ color: 'var(--emerald)' }}>
              {submitted ? '✓ Opening your email client with the draft ready!' : 'Opens mailto draft — zero tracking.'}
            </span>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono-code text-[12px] font-medium text-white transition-transform hover:scale-[1.02]"
              style={{ background: 'linear-gradient(135deg, var(--accent), var(--cyan))' }}
            >
              <Send className="h-3.5 w-3.5" />
              Send message
            </button>
          </div>
        </form>
      </Reveal>

      {/* Final CTA + Desk Buddy */}
      <Reveal delay={0.12}>
        <div className="mt-12 flex flex-col items-center text-center">
          <h3 className="font-serif-display text-[38px] leading-tight sm:text-[44px]" style={{ color: 'var(--ink)' }}>
            Let&apos;s build something secure.
          </h3>
          <p className="mt-2 max-w-md text-[14px]" style={{ color: 'var(--ink-secondary)' }}>
            Open to cybersecurity internships, AI security research, CTF collaborations, and software engineering roles.
          </p>
          <div className="mt-6 flex flex-col items-center">
            <DeskBuddy />
            <a
              href={`mailto:${PROFILE.contact.email}`}
              className="relative z-0 inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-white shadow-lg transition-transform hover:scale-[1.03]"
              style={{
                background: 'linear-gradient(135deg, var(--accent), var(--cyan))',
                boxShadow: '0 8px 30px -8px var(--accent-glow)',
              }}
            >
              <Mail className="h-4 w-4" />
              Say hello to Akshit
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
