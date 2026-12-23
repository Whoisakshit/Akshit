import { useEffect, useState } from 'react'
import { Command, FileText, Moon, Sun, Menu, X } from 'lucide-react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'

interface NavbarProps {
  theme: 'dark' | 'light'
  onToggleTheme: (event: React.MouseEvent<HTMLButtonElement>) => void
  onOpenCommand: () => void
  onOpenResume: () => void
  activeSection: string
  currentPath: string
  onNavigate: (to: string) => void
}

const NAV_LINKS = [
  { id: 'home', path: '/', label: 'Home' },
  { id: 'experience', path: '/experience', label: 'Experience' },
  { id: 'projects', path: '/projects', label: 'Projects' },
  { id: 'terminal', path: '/#terminal', label: 'Terminal' },
  { id: 'contact', path: '/contact', label: 'Contact' },
]

export function Navbar({
  theme,
  onToggleTheme,
  onOpenCommand,
  onOpenResume,
  activeSection,
  currentPath,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (link: (typeof NAV_LINKS)[number]) => {
    setMobileOpen(false)
    onNavigate(link.path)
  }

  const isLinkActive = (link: (typeof NAV_LINKS)[number]) => {
    if (currentPath === '/') {
      return activeSection === link.id
    }
    if (link.path === '/projects' && currentPath.startsWith('/projects')) return true
    return currentPath === link.path
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? 'backdrop-blur-md' : 'backdrop-blur-sm'
      }`}
      style={{
        backgroundColor: 'var(--nav-bg)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex h-13 max-w-[880px] items-center justify-between border-x px-4 sm:px-6" style={{ borderColor: 'var(--border)' }}>
        {/* Left: Monogram logo */}
        <button
          onClick={() => onNavigate('/')}
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Go to home"
        >
          <span
            className="relative flex h-7 w-7 items-center justify-center rounded-md border text-xs font-bold tracking-tight transition-all duration-300 group-hover:scale-105"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
              color: 'var(--accent)',
              boxShadow: '0 0 0 0 var(--accent-glow)',
            }}
          >
            <span className="font-mono-code font-semibold">AK</span>
            <span
              className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--cyan)' }}
            />
          </span>
          <span className="hidden font-mono-code text-[11px] tracking-wide sm:inline" style={{ color: 'var(--ink-muted)' }}>
            whois<span style={{ color: 'var(--ink)' }}>akshit</span>
          </span>
        </button>

        {/* Center/Right: Desktop Nav */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link)
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link)}
                  className="relative rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors"
                  style={{
                    color: active ? 'var(--ink)' : 'var(--ink-secondary)',
                  }}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="mx-1.5 hidden h-4 w-px md:block" style={{ backgroundColor: 'var(--border-strong)' }} />

          {/* Command palette trigger */}
          <button
            onClick={onOpenCommand}
            className="flex h-8 items-center gap-1.5 rounded-md border px-2 font-mono-code text-[11px] transition-colors hover:border-[var(--accent)]"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
            title="Open command palette (Ctrl+K / Cmd+K)"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            <span className="hidden sm:inline">K</span>
          </button>

          {/* Quick Resume button */}
          <button
            onClick={onOpenResume}
            className="hidden h-8 items-center gap-1.5 rounded-md border px-2.5 font-mono-code text-[11px] transition-colors hover:border-[var(--cyan)] sm:flex"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink-secondary)',
            }}
            title="View interactive resume"
          >
            <FileText className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />
            CV
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-md border transition-all duration-200 hover:scale-105 hover:border-[var(--accent)]"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />
            ) : (
              <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-md border md:hidden"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
              color: 'var(--ink)',
            }}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        className="h-[2px] origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, var(--accent), var(--cyan))',
        }}
      />

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t md:hidden"
            style={{
              borderColor: 'var(--border)',
              backgroundColor: 'var(--surface)',
            }}
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link)}
                  className="flex items-center justify-between rounded-md px-3 py-2 text-left text-sm font-medium"
                  style={{
                    color: isLinkActive(link) ? 'var(--accent)' : 'var(--ink)',
                    backgroundColor: isLinkActive(link) ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  <span>{link.label}</span>
                  <span className="font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                    {link.path}
                  </span>
                </button>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false)
                  onOpenResume()
                }}
                className="mt-1 flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium"
                style={{ borderColor: 'var(--border)', color: 'var(--cyan)' }}
              >
                <FileText className="h-4 w-4" />
                Open Interactive Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
