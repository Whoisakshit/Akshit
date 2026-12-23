import { useCallback, useEffect, useState } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Command,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Printer,
  Shield,
  Terminal,
} from 'lucide-react'
import { PROFILE, PROJECTS, ProjectItem } from './data/profile'
import { useRoute } from './lib/router'
import { Navbar } from './components/Navbar'
import { HeroBanner } from './components/HeroBanner'
import { ExperienceSection } from './components/ExperienceSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ProjectDetailPage } from './components/ProjectDetailPage'
import { AuralisLabWidget } from './components/AuralisLabWidget'
import { TypingPlayground } from './components/TypingPlayground'
import { InteractiveTerminal } from './components/InteractiveTerminal'
import { TechStackSection } from './components/TechStackSection'
import { GitHubActivity } from './components/GitHubActivity'
import { ContactSection } from './components/ContactSection'
import { CommandPalette } from './components/CommandPalette'
import { ResumeModal } from './components/ResumeModal'
import { Reveal } from './components/Reveal'

function LiveClock() {
  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
        setTimeStr(`${fmt.format(new Date())} IST`)
      } catch {
        setTimeStr(new Date().toLocaleTimeString())
      }
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return <span>{timeStr || 'IST'}</span>
}

function SubpageHeader({
  title,
  onNavigate,
}: {
  title: string
  onNavigate: (to: string) => void
}) {
  return (
    <div className="px-5 pt-8 sm:px-8">
      <button
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-code text-[11px] transition-colors hover:border-[var(--cyan)]"
        style={{
          borderColor: 'var(--border-strong)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink-secondary)',
        }}
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to overview
      </button>
      <p className="mt-4 font-mono-code text-[10.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
        Dedicated Route // {title}
      </p>
    </div>
  )
}

export default function App() {
  const { path, navigate } = useRoute()
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('akshit-theme')
      if (saved === 'light' || saved === 'dark') return saved
    }
    return 'dark'
  })
  const [commandOpen, setCommandOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)
  const [activeSection, setActiveSection] = useState('home')
  const [emailCopied, setEmailCopied] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  // Check if path matches /projects/:id
  const projectDetailMatch = path.startsWith('/projects/')
    ? PROJECTS.find((p) => p.id === path.slice('/projects/'.length))
    : undefined

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
    window.localStorage.setItem('akshit-theme', theme)
  }, [theme])

  // Update page title by route
  useEffect(() => {
    if (path === '/') document.title = 'Akshit Khurana — Cybersecurity Engineer & AI Developer'
    else if (path === '/projects') document.title = 'Projects · Akshit Khurana'
    else if (path === '/experience') document.title = 'Experience & Certifications · Akshit Khurana'
    else if (path === '/contact') document.title = 'Contact · Akshit Khurana'
    else if (path === '/resume') document.title = 'Resume · Akshit Khurana'
  }, [path])

  // Track active nav section on home overview
  useEffect(() => {
    if (path !== '/') return
    const ids = ['home', 'experience', 'projects', 'terminal', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [path])

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Radial circular View Transition theme toggle
  const toggleTheme = useCallback(
    (event?: React.MouseEvent<HTMLButtonElement>) => {
      const next = theme === 'dark' ? 'light' : 'dark'
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> }
      }

      if (!doc.startViewTransition || !event) {
        setTheme(next)
        return
      }

      const x = event.clientX
      const y = event.clientY
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const transition = doc.startViewTransition(() => setTheme(next))
      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 520,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
    },
    [theme],
  )

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.contact.email).catch(() => {})
    setEmailCopied(true)
    setToast(`Copied ${PROFILE.contact.email}`)
    setTimeout(() => setEmailCopied(false), 2200)
    setTimeout(() => setToast(null), 2400)
  }, [])

  const openProjectById = (id: string) => {
    const found = PROJECTS.find((p) => p.id === id)
    if (found) setSelectedProject(found)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip" style={{ backgroundColor: 'var(--bg)' }}>
        {/* Ambient Background Glow */}
        <div
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] opacity-40"
          style={{
            background:
              theme === 'dark'
                ? 'radial-gradient(ellipse 65% 55% at 50% -10%, rgba(155,92,255,0.22), transparent), radial-gradient(ellipse 40% 40% at 80% 10%, rgba(0,217,255,0.12), transparent)'
                : 'radial-gradient(ellipse 65% 55% at 50% -10%, rgba(124,58,237,0.14), transparent)',
          }}
        />
        <div className="gutter-pattern pointer-events-none fixed inset-0 -z-20 opacity-40" />

        {/* Sticky Navbar */}
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommand={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          activeSection={activeSection}
          currentPath={path}
          onNavigate={navigate}
        />

        {/* Main 880px Wireframe Rail Shell */}
        <div className="relative mx-auto max-w-[880px] border-x" style={{ borderColor: 'var(--border)' }}>
          {/* Wide-screen Gutter Annotations on Home */}
          {path === '/' && (
            <>
              <aside className="pointer-events-none absolute -left-[195px] top-[340px] hidden w-[170px] text-right xl:block">
                <p className="font-mono-code text-[10.5px] italic leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  AI × offensive security &amp; Linux systems
                </p>
                <svg width="88" height="36" viewBox="0 0 88 36" fill="none" className="ml-auto mt-1 opacity-55">
                  <path d="M4 6 C 32 10, 56 26, 82 22" stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="3 3" />
                  <path d="M77 18 L83 22 L77 27" stroke="var(--accent)" strokeWidth="1.1" />
                </svg>
              </aside>

              <aside className="pointer-events-none absolute -right-[195px] top-[270px] hidden w-[170px] text-left xl:block">
                <p className="font-mono-code text-[10.5px] italic leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  4th place national CTF · AWS CCP
                </p>
                <svg width="88" height="36" viewBox="0 0 88 36" fill="none" className="mt-1 opacity-55">
                  <path d="M84 6 C 56 10, 32 26, 6 22" stroke="var(--cyan)" strokeWidth="1.1" strokeDasharray="3 3" />
                  <path d="M11 18 L5 22 L11 27" stroke="var(--cyan)" strokeWidth="1.1" />
                </svg>
              </aside>
            </>
          )}

          <main className="min-h-[76vh]">
            {projectDetailMatch ? (
              <ProjectDetailPage project={projectDetailMatch} onNavigate={navigate} />
            ) : path === '/projects' ? (
              <>
                <SubpageHeader title="/projects" onNavigate={navigate} />
                <ProjectsSection
                  selectedProject={selectedProject}
                  onSelectProject={setSelectedProject}
                  onNavigate={navigate}
                  standalone
                />
              </>
            ) : path === '/experience' ? (
              <>
                <SubpageHeader title="/experience" onNavigate={navigate} />
                <ExperienceSection />
                <section className="full-bleed-rule px-5 py-12 sm:px-8">
                  <Reveal>
                    <p className="mb-1 font-mono-code text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--cyan)' }}>
                      Academic Foundation
                    </p>
                    <h2 className="font-serif-display text-[36px] leading-none" style={{ color: 'var(--ink)' }}>
                      Education
                    </h2>
                    <div className="mt-5 rounded-xl border p-5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[16px] font-semibold" style={{ color: 'var(--ink)' }}>
                          {PROFILE.education.institution}
                        </h3>
                        <span className="font-mono-code text-[11px]" style={{ color: 'var(--cyan)' }}>
                          {PROFILE.education.period}
                        </span>
                      </div>
                      <p className="mt-1 text-[14px]" style={{ color: 'var(--ink-secondary)' }}>
                        {PROFILE.education.degree} &middot; <strong style={{ color: 'var(--ink)' }}>CGPA {PROFILE.education.cgpa}</strong>
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {PROFILE.education.coursework.map((cw) => (
                          <span
                            key={cw}
                            className="rounded-md border px-2 py-0.5 font-mono-code text-[10.5px]"
                            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)', color: 'var(--ink-secondary)' }}
                          >
                            {cw}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </section>
              </>
            ) : path === '/contact' ? (
              <>
                <SubpageHeader title="/contact" onNavigate={navigate} />
                <ContactSection
                  onOpenResume={() => setResumeOpen(true)}
                  onCopyEmail={handleCopyEmail}
                  emailCopied={emailCopied}
                />
              </>
            ) : path === '/resume' ? (
              <>
                <SubpageHeader title="/resume" onNavigate={navigate} />
                <section className="px-5 pb-16 pt-6 sm:px-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <h1 className="font-serif-display text-[40px] leading-none" style={{ color: 'var(--ink)' }}>
                      Curriculum Vitae
                    </h1>
                    <button
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono-code text-[11.5px] font-medium text-white"
                      style={{ background: 'linear-gradient(135deg, var(--accent), var(--cyan))' }}
                    >
                      <Printer className="h-3.5 w-3.5" />
                      Print / Save PDF
                    </button>
                  </div>
                  <div
                    id="printable-resume"
                    className="rounded-2xl border p-6 text-[13.5px] leading-relaxed sm:p-9"
                    style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
                  >
                    <div className="border-b pb-4 text-center" style={{ borderColor: 'var(--border-strong)' }}>
                      <h2 className="font-serif-display text-4xl">AKSHIT KHURANA</h2>
                      <p className="mt-1 font-medium" style={{ color: 'var(--accent)' }}>
                        Software Engineering Intern | Full-Stack Development | Cloud &amp; Cyber Security
                      </p>
                      <p className="mt-1 font-mono-code text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                        {PROFILE.location} · {PROFILE.contact.phone} · {PROFILE.contact.email}
                      </p>
                      <div className="mt-1.5 flex flex-wrap justify-center gap-4 font-mono-code text-[11px]" style={{ color: 'var(--cyan)' }}>
                        <a href={PROFILE.contact.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                          github.com/Whoisakshit <ExternalLink className="h-3 w-3" />
                        </a>
                        <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                          linkedin.com/in/akshit-khurana-ab052b326 <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                    <div className="mt-5 space-y-5" style={{ color: 'var(--ink-secondary)' }}>
                      <div>
                        <h3 className="mb-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Education</h3>
                        <p className="font-semibold" style={{ color: 'var(--ink)' }}>{PROFILE.education.institution} — {PROFILE.education.campus} ({PROFILE.education.period})</p>
                        <p>{PROFILE.education.degree} | CGPA: {PROFILE.education.cgpa}</p>
                      </div>
                      <div>
                        <h3 className="mb-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Experience</h3>
                        <p className="font-semibold" style={{ color: 'var(--ink)' }}>Vice Head, Cyber Security Club — Graphic Era Hill University</p>
                        <p>Co-lead operations, workshops, network security, Linux hardening, and national-level CTF strategy.</p>
                      </div>
                      <div>
                        <h3 className="mb-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Achievements &amp; Certifications</h3>
                        <ul className="list-disc space-y-1 pl-5">
                          <li><strong style={{ color: 'var(--ink)' }}>National-Level CTF Competition:</strong> 4th place nationwide (2-member team).</li>
                          <li><strong style={{ color: 'var(--ink)' }}>AWS Certified Cloud Practitioner:</strong> Amazon Web Services (AWS).</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="mb-1.5 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Featured Projects</h3>
                        <ul className="space-y-1.5">
                          {PROJECTS.map((p) => (
                            <li key={p.id}>
                              <strong style={{ color: 'var(--ink)' }}>{p.title}</strong> ({p.tech.slice(0, 4).join(', ')}) — {p.tagline}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            ) : (
              /* HOME OVERVIEW (/) */
              <>
                <section id="home" className="scroll-mt-16 px-5 pb-12 pt-5 sm:px-8 sm:pt-7">
                  <motion.div
                    initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <HeroBanner theme={theme} />
                  </motion.div>

                  {/* Profile Header Row */}
                  <motion.div
                    initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border shadow-lg sm:h-18 sm:w-18"
                        style={{
                          borderColor: 'var(--border-strong)',
                          background:
                            theme === 'dark'
                              ? 'linear-gradient(145deg, #161826, #0d0f17)'
                              : 'linear-gradient(145deg, #ffffff, #eef0fb)',
                        }}
                      >
                        <Shield className="h-7 w-7" style={{ color: 'var(--accent)' }} />
                        <span
                          className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-lg border font-mono-code text-[9px] font-bold"
                          style={{
                            borderColor: 'var(--border-strong)',
                            backgroundColor: 'var(--bg)',
                            color: 'var(--cyan)',
                          }}
                        >
                          AK
                        </span>
                      </div>

                      <div>
                        <h1 className="font-serif-display text-[38px] leading-none sm:text-[46px]" style={{ color: 'var(--ink)' }}>
                          {PROFILE.name}
                        </h1>
                        <p className="mt-1.5 text-[14px] font-medium sm:text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
                          {PROFILE.title}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-code text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" style={{ color: 'var(--cyan)' }} />
                            {PROFILE.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GraduationCap className="h-3 w-3" style={{ color: 'var(--accent)' }} />
                            GEHU Bhimtal &middot; &rsquo;28
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => navigate('/contact')}
                      className="inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 font-mono-code text-[10.5px] transition-colors hover:border-[var(--emerald)]"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--surface)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      <span className="status-pulse relative flex h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--emerald)' }} />
                      {PROFILE.availability}
                    </button>
                  </motion.div>

                  {/* Tagline + Summary */}
                  <motion.div
                    initial={{ opacity: 0, y: 14, filter: 'blur(5px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6"
                  >
                    <p
                      className="border-l-2 pl-3.5 font-mono-code text-[12.5px] italic sm:text-[13px]"
                      style={{ borderColor: 'var(--accent)', color: 'var(--cyan)' }}
                    >
                      &ldquo;{PROFILE.tagline}&rdquo;
                    </p>

                    <p className="mt-4 max-w-[68ch] text-[14.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      I build intelligent security tooling and full-stack software — from{' '}
                      <button
                        onClick={() => openProjectById('auralis')}
                        className="font-medium underline decoration-[var(--accent)]/60 underline-offset-4 transition-colors hover:text-[var(--accent)]"
                        style={{ color: 'var(--ink)' }}
                      >
                        Auralis
                      </button>{' '}
                      voice-cloning detection to{' '}
                      <button
                        onClick={() => openProjectById('ctf-solver')}
                        className="font-medium underline decoration-[var(--cyan)]/60 underline-offset-4 transition-colors hover:text-[var(--cyan)]"
                        style={{ color: 'var(--ink)' }}
                      >
                        multi-agent CTF solvers
                      </button>{' '}
                      and{' '}
                      <button
                        onClick={() => openProjectById('pentagi')}
                        className="font-medium underline decoration-[var(--accent)]/60 underline-offset-4 transition-colors hover:text-[var(--accent)]"
                        style={{ color: 'var(--ink)' }}
                      >
                        automated pentesting
                      </button>
                      .
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2 font-mono-code text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {PROFILE.specialtyChips.map((chip, idx) => (
                        <span key={chip} className="inline-flex items-center gap-2">
                          <span>{chip}</span>
                          {idx < PROFILE.specialtyChips.length - 1 && (
                            <span style={{ color: 'var(--accent)' }}>&middot;</span>
                          )}
                        </span>
                      ))}
                    </div>

                    {/* Action Bar */}
                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <button
                        onClick={() => setResumeOpen(true)}
                        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-white transition-transform hover:scale-[1.03]"
                        style={{
                          background: 'linear-gradient(135deg, var(--accent), var(--cyan))',
                          boxShadow: '0 6px 24px -8px var(--accent-glow)',
                        }}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Resume
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        onClick={() => navigate('/#terminal')}
                        className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors hover:border-[var(--cyan)]"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: 'var(--surface)',
                          color: 'var(--ink)',
                        }}
                      >
                        <Terminal className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />
                        Launch Shell
                      </button>

                      <button
                        onClick={() => navigate('/contact')}
                        className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors hover:border-[var(--accent)]"
                        style={{
                          borderColor: 'var(--border-strong)',
                          backgroundColor: 'var(--surface)',
                          color: 'var(--ink)',
                        }}
                      >
                        <Mail className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                        Contact me
                      </button>

                      <button
                        onClick={() => setCommandOpen(true)}
                        className="hidden items-center gap-1.5 rounded-full border px-3 py-2 font-mono-code text-[11px] transition-colors hover:border-[var(--accent)] sm:inline-flex"
                        style={{
                          borderColor: 'var(--border)',
                          color: 'var(--ink-muted)',
                        }}
                      >
                        <Command className="h-3 w-3" />
                        Ctrl+K
                      </button>
                    </div>

                    {/* Metric Strip */}
                    <div
                      className="mt-7 grid grid-cols-2 overflow-hidden rounded-xl border sm:grid-cols-4"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                    >
                      {PROFILE.quickStats.map((stat, idx) => (
                        <div
                          key={stat.label}
                          className={`p-3.5 sm:p-4 ${
                            idx < 3 ? 'border-b sm:border-b-0 sm:border-r' : ''
                          } ${idx % 2 === 0 ? 'border-r sm:border-r' : ''}`}
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <p
                            className="font-mono-code text-xl font-semibold sm:text-2xl"
                            style={{ color: idx % 2 === 0 ? 'var(--accent)' : 'var(--cyan)' }}
                          >
                            {stat.value}
                          </p>
                          <p className="mt-0.5 text-[12px] font-medium" style={{ color: 'var(--ink)' }}>
                            {stat.label}
                          </p>
                          <p className="font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                            {stat.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </section>

                <ExperienceSection />

                <ProjectsSection
                  selectedProject={selectedProject}
                  onSelectProject={setSelectedProject}
                  onNavigate={navigate}
                />

                <AuralisLabWidget />

                <InteractiveTerminal
                  onOpenProject={(proj) => setSelectedProject(proj)}
                  onOpenResume={() => setResumeOpen(true)}
                  onToggleTheme={() => toggleTheme()}
                />

                <section className="full-bleed-rule px-5 py-14 sm:px-8">
                  <Reveal>
                    <p className="mb-1 font-mono-code text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
                      03b // Profile Note
                    </p>
                    <h2 className="font-serif-display text-[36px] leading-none sm:text-[42px]" style={{ color: 'var(--ink)' }}>
                      About
                    </h2>
                    <div className="mt-5 max-w-[68ch] space-y-3.5 text-[14.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {PROFILE.bio.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      <span className="font-mono-code text-[10.5px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                        Exploring:
                      </span>
                      {PROFILE.interests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-full border px-2.5 py-1 font-mono-code text-[10.5px]"
                          style={{
                            borderColor: 'var(--border)',
                            backgroundColor: 'var(--surface)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                </section>

                <TechStackSection onOpenProject={(proj) => setSelectedProject(proj)} />

                <GitHubActivity />

                <TypingPlayground />

                <ContactSection
                  onOpenResume={() => setResumeOpen(true)}
                  onCopyEmail={handleCopyEmail}
                  emailCopied={emailCopied}
                />
              </>
            )}
          </main>

          {/* Footer */}
          <footer
            className="full-bleed-rule flex flex-col items-start justify-between gap-2 px-5 py-6 font-mono-code text-[11px] sm:flex-row sm:items-center sm:px-8"
            style={{ color: 'var(--ink-muted)' }}
          >
            <div>
              Built for <span style={{ color: 'var(--ink)' }}>{PROFILE.name}</span> &copy; 2026
            </div>
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--emerald)' }} />
              <span>Bhimtal, India</span>
              <span>&middot;</span>
              <span style={{ color: 'var(--cyan)' }}>
                <LiveClock />
              </span>
            </div>
          </footer>
        </div>

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={() => toggleTheme()}
          onOpenResume={() => setResumeOpen(true)}
          onOpenProject={(proj) => setSelectedProject(proj)}
          onCopyEmail={handleCopyEmail}
          onNavigate={navigate}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-5 right-5 z-[90] inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono-code text-xs shadow-xl"
              style={{
                borderColor: 'var(--emerald)',
                backgroundColor: 'var(--surface)',
                color: 'var(--ink)',
              }}
            >
              <Check className="h-3.5 w-3.5" style={{ color: 'var(--emerald)' }} />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
