import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  User,
} from 'lucide-react'
import { PROFILE, PROJECTS, ProjectItem } from '../data/profile'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  onOpenResume: () => void
  onOpenProject: (project: ProjectItem) => void
  onCopyEmail: () => void
  onNavigate: (to: string) => void
}

interface ActionItem {
  id: string
  group: string
  label: string
  hint: string
  icon: React.ReactNode
  run: () => void
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onOpenResume,
  onOpenProject,
  onCopyEmail,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const actions = useMemo<ActionItem[]>(
    () => [
      { id: 'nav-home', group: 'Navigate', label: 'Go to Overview', hint: '/', icon: <User className="h-4 w-4" />, run: () => onNavigate('/') },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience & Certifications Page', hint: '/experience', icon: <ArrowRight className="h-4 w-4" />, run: () => onNavigate('/experience') },
      { id: 'nav-proj', group: 'Navigate', label: 'Projects Explorer Page', hint: '/projects', icon: <FolderGit2 className="h-4 w-4" />, run: () => onNavigate('/projects') },
      { id: 'nav-term', group: 'Navigate', label: 'Open Interactive Terminal', hint: '/#terminal', icon: <Terminal className="h-4 w-4" />, run: () => onNavigate('/#terminal') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact Page', hint: '/contact', icon: <Mail className="h-4 w-4" />, run: () => onNavigate('/contact') },
      { id: 'act-resume', group: 'Quick Actions', label: 'View Interactive Resume', hint: 'PDF / Print', icon: <FileText className="h-4 w-4" />, run: onOpenResume },
      { id: 'act-resume-page', group: 'Quick Actions', label: 'Open Full Resume Page', hint: '/resume', icon: <FileText className="h-4 w-4" />, run: () => onNavigate('/resume') },
      { id: 'act-email', group: 'Quick Actions', label: 'Copy Email Address', hint: PROFILE.contact.email, icon: <Copy className="h-4 w-4" />, run: onCopyEmail },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'theme',
        icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: onToggleTheme,
      },
      { id: 'ext-gh', group: 'Links', label: 'Open GitHub Profile', hint: '@Whoisakshit', icon: <Github className="h-4 w-4" />, run: () => window.open(PROFILE.contact.github, '_blank', 'noreferrer') },
      { id: 'ext-li', group: 'Links', label: 'Open LinkedIn Profile', hint: 'in/akshit-khurana-ab052b326', icon: <Linkedin className="h-4 w-4" />, run: () => window.open(PROFILE.contact.linkedin, '_blank', 'noreferrer') },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: `${p.title} — ${p.tagline}`,
        hint: `/projects/${p.id}`,
        icon: <FolderGit2 className="h-4 w-4" />,
        run: () => onNavigate(`/projects/${p.id}`),
      })),
    ],
    [theme, onToggleTheme, onOpenResume, onOpenProject, onCopyEmail, onNavigate],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q),
    )
  }, [actions, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelected(0)
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [open])

  useEffect(() => {
    setSelected(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault()
        filtered[selected].run()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, filtered, selected, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <div className="flex items-center gap-3 border-b px-4 py-3" style={{ borderColor: 'var(--border)' }}>
              <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, commands..."
                className="min-w-0 flex-1 bg-transparent text-sm focus:outline-none"
                style={{ color: 'var(--ink)' }}
              />
              <kbd
                className="rounded border px-1.5 py-0.5 font-mono-code text-[10px]"
                style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
              >
                ESC
              </kbd>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono-code text-xs" style={{ color: 'var(--ink-muted)' }}>
                  No matching commands for “{query}”
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === selected
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setSelected(idx)}
                      onClick={() => {
                        item.run()
                        onClose()
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition-colors"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                        color: isActive ? 'var(--ink)' : 'var(--ink-secondary)',
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span style={{ color: isActive ? 'var(--cyan)' : 'var(--ink-muted)' }}>
                          {item.icon}
                        </span>
                        <span className="truncate font-medium">{item.label}</span>
                      </div>
                      <span className="shrink-0 font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                        {item.hint}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <div
              className="flex items-center justify-between border-t px-4 py-2 font-mono-code text-[10px]"
              style={{ borderColor: 'var(--border)', color: 'var(--ink-muted)' }}
            >
              <span>↑↓ navigate · ↵ select</span>
              <span style={{ color: 'var(--cyan)' }}>Ctrl+K / ⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
