import { useEffect, useRef, useState } from 'react'
import { CornerDownLeft, RotateCcw, Sparkles, Terminal as TerminalIcon } from 'lucide-react'
import { PROFILE, PROJECTS, ProjectItem, SKILLS } from '../data/profile'
import { Reveal } from './Reveal'

interface InteractiveTerminalProps {
  onOpenProject: (project: ProjectItem) => void
  onOpenResume: () => void
  onToggleTheme: () => void
}

interface TermLine {
  id: number
  type: 'input' | 'output' | 'accent' | 'cyan' | 'emerald' | 'error'
  text: string
}

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'projects',
  'skills',
  'ctf',
  'certifications',
  'nmap akshit.dev',
  'sudo hire',
]

const COMMAND_NAMES = [
  'help',
  'whoami',
  'about',
  'projects',
  'cat auralis.md',
  'cat pentagi.md',
  'cat ctf-solver.md',
  'cat campusone.md',
  'cat resume.txt',
  'skills',
  'certifications',
  'ctf',
  'ls',
  'contact',
  'nmap akshit.dev',
  'status',
  'theme',
  'sudo hire',
  'clear',
]

const WELCOME_LINES: TermLine[] = [
  { id: 1, type: 'accent', text: '┌──(akshit㉿sec-lab)-[~/portfolio]' },
  { id: 2, type: 'output', text: "│ Akshit Khurana · Cybersecurity & AI Developer Shell v2.6" },
  { id: 3, type: 'cyan', text: "└─ Type 'help' or click any quick chip below to explore." },
]

export function InteractiveTerminal({
  onOpenProject,
  onOpenResume,
  onToggleTheme,
}: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TermLine[]>(WELCOME_LINES)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState(-1)
  const idCounter = useRef(10)
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const pushLines = (newLines: Omit<TermLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l) => ({ ...l, id: idCounter.current++ })),
    ])
  }

  const runCommand = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return

    setHistory((prev) => [cmd, ...prev.slice(0, 29)])
    setHistIdx(-1)
    setInput('')

    const lower = cmd.toLowerCase()

    if (lower === 'clear' || lower === 'cls') {
      setLines(WELCOME_LINES)
      return
    }

    pushLines([{ type: 'input', text: `akshit@sec-lab:~$ ${cmd}` }])

    if (lower === 'help') {
      pushLines([
        { type: 'cyan', text: 'Available commands:' },
        { type: 'output', text: '  whoami            — identity & headline' },
        { type: 'output', text: '  about             — concise engineering bio' },
        { type: 'output', text: '  projects          — list featured builds' },
        { type: 'output', text: '  cat <project>.md  — inspect project (e.g. cat auralis.md)' },
        { type: 'output', text: '  skills            — grouped technical stack' },
        { type: 'output', text: '  ctf               — CTF leadership & national rank' },
        { type: 'output', text: '  certifications    — verified credentials' },
        { type: 'output', text: '  cat resume.txt    — open interactive resume viewer' },
        { type: 'output', text: '  ls                — list virtual workspace files' },
        { type: 'output', text: '  nmap akshit.dev   — simulated skill port scan' },
        { type: 'output', text: '  contact           — email, phone, GitHub & LinkedIn' },
        { type: 'output', text: '  theme             — toggle dark / light mode' },
        { type: 'output', text: '  sudo hire         — unlock recruiter message' },
        { type: 'output', text: '  clear             — reset terminal output' },
      ])
      return
    }

    if (lower === 'whoami') {
      pushLines([
        { type: 'accent', text: `${PROFILE.name} (${PROFILE.handle})` },
        { type: 'output', text: `${PROFILE.title}` },
        { type: 'output', text: `${PROFILE.education.degree}` },
        { type: 'output', text: `${PROFILE.education.institution} · ${PROFILE.education.period} · CGPA ${PROFILE.education.cgpa}` },
        { type: 'emerald', text: `Status: ${PROFILE.availability}` },
      ])
      return
    }

    if (lower === 'about') {
      pushLines(PROFILE.bio.map((p) => ({ type: 'output' as const, text: p })))
      return
    }

    if (lower === 'ls') {
      pushLines([
        { type: 'cyan', text: 'README.md   resume.txt   auralis.md   pentagi.md   ctf-solver.md' },
        { type: 'cyan', text: 'campusone.md   process-monitor.md   route-optimizer.md   contact.vcf' },
      ])
      return
    }

    if (lower === 'projects') {
      pushLines([
        { type: 'cyan', text: `Found ${PROJECTS.length} featured systems:` },
        ...PROJECTS.map((p) => ({
          type: 'output' as const,
          text: `  [${p.number}] ${p.title.padEnd(16)} — ${p.tagline} (${p.status})`,
        })),
        { type: 'accent', text: "Tip: run 'cat auralis.md' or click a project card above." },
      ])
      return
    }

    if (lower.startsWith('cat ')) {
      const target = lower.replace('cat ', '').trim().replace('.md', '').replace('.txt', '')
      if (target === 'resume') {
        pushLines([{ type: 'emerald', text: 'Opening Interactive Resume Viewer...' }])
        onOpenResume()
        return
      }
      if (target === 'readme') {
        pushLines([{ type: 'output', text: PROFILE.tagline }])
        return
      }
      if (target === 'contact' || target === 'contact.vcf') {
        runCommand('contact')
        return
      }
      const match = PROJECTS.find(
        (p) => p.id === target || p.title.toLowerCase() === target,
      )
      if (match) {
        pushLines([
          { type: 'accent', text: `# ${match.title} — ${match.tagline}` },
          { type: 'output', text: match.longDescription },
          { type: 'cyan', text: `Stack: ${match.tech.join(', ')}` },
          { type: 'emerald', text: `Opening case study modal for ${match.title}...` },
        ])
        setTimeout(() => onOpenProject(match), 280)
        return
      }
      pushLines([{ type: 'error', text: `cat: ${cmd.slice(4)}: No such file in ~/portfolio` }])
      return
    }

    if (lower === 'skills') {
      const groups = ['Languages', 'Cybersecurity', 'AI & Backend', 'Cloud & DevOps', 'Tools'] as const
      pushLines(
        groups.map((g) => ({
          type: 'output' as const,
          text: `${g.padEnd(15)}: ${SKILLS.filter((s) => s.category === g)
            .map((s) => s.name)
            .join(', ')}`,
        })),
      )
      return
    }

    if (lower === 'ctf') {
      pushLines([
        { type: 'accent', text: 'Capture The Flag & Security Leadership:' },
        { type: 'emerald', text: '  ★ 4th Place Nationwide — National-Level CTF Competition (2-member team)' },
        { type: 'output', text: '  • Vice Head, Cyber Security Club — GEHU Bhimtal' },
        { type: 'output', text: '  • Built ctf-solver: Dockerized 3-agent LLM solver (Claude, Codex, Gemini)' },
      ])
      return
    }

    if (lower === 'certifications' || lower === 'certs') {
      pushLines(
        PROFILE.certifications.map((c) => ({
          type: 'emerald' as const,
          text: `  ✓ ${c.title} — ${c.issuer} [${c.badge}]`,
        })),
      )
      return
    }

    if (lower === 'contact') {
      pushLines([
        { type: 'cyan', text: 'Reach Akshit Khurana:' },
        { type: 'output', text: `  Email    : ${PROFILE.contact.email}` },
        { type: 'output', text: `  Phone    : ${PROFILE.contact.phone}` },
        { type: 'output', text: `  GitHub   : ${PROFILE.contact.github}` },
        { type: 'output', text: `  LinkedIn : ${PROFILE.contact.linkedin}` },
      ])
      return
    }

    if (lower === 'status') {
      pushLines([
        { type: 'emerald', text: `[OK] Availability : ${PROFILE.availability}` },
        { type: 'output', text: `[INFO] Location   : ${PROFILE.location}` },
        { type: 'output', text: `[INFO] Semester   : ${PROFILE.education.semester} (Class of 2028)` },
      ])
      return
    }

    if (lower === 'theme') {
      onToggleTheme()
      pushLines([{ type: 'cyan', text: 'Toggled color theme with radial transition.' }])
      return
    }

    if (lower.startsWith('nmap')) {
      pushLines([
        { type: 'cyan', text: 'Starting simulated scan on akshit.dev (0.04s) ...' },
        { type: 'output', text: 'PORT      STATE   SERVICE' },
        { type: 'emerald', text: '22/tcp    open    linux-hardening' },
        { type: 'emerald', text: '443/tcp   open    web-app-pentesting' },
        { type: 'emerald', text: '8000/tcp  open    fastapi-auralis-ml' },
        { type: 'emerald', text: '2375/tcp  open    docker-ctf-sandboxes' },
        { type: 'emerald', text: '3306/tcp  open    mysql-normalized-db' },
        { type: 'accent', text: 'Scan complete: 5/5 core capabilities online (simulated output).' },
      ])
      return
    }

    if (lower === 'sudo hire' || lower === 'sudo hire akshit') {
      pushLines([
        { type: 'accent', text: '[sudo] access granted — recruiter privilege elevated.' },
        { type: 'emerald', text: '✓ Akshit Khurana is actively open to Cybersecurity & SWE internships!' },
        { type: 'output', text: `→ Direct line: ${PROFILE.contact.email} | ${PROFILE.contact.phone}` },
      ])
      return
    }

    pushLines([
      { type: 'error', text: `command not found: ${cmd}` },
      { type: 'output', text: "Type 'help' to see available commands." },
    ])
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const next = Math.min(histIdx + 1, history.length - 1)
      setHistIdx(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIdx <= 0) {
        setHistIdx(-1)
        setInput('')
        return
      }
      const next = histIdx - 1
      setHistIdx(next)
      setInput(history[next])
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const q = input.toLowerCase()
      const match = COMMAND_NAMES.find((c) => c.startsWith(q))
      if (match) setInput(match)
    }
  }

  const lineColor = (type: TermLine['type']) => {
    switch (type) {
      case 'input':
        return '#F3F5FA'
      case 'accent':
        return '#C084FC'
      case 'cyan':
        return '#00D9FF'
      case 'emerald':
        return '#34D399'
      case 'error':
        return '#FB7185'
      default:
        return '#CBD5E1'
    }
  }

  return (
    <section id="terminal" className="full-bleed-rule scroll-mt-14 px-5 py-14 sm:px-8">
      <Reveal>
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 font-mono-code text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--cyan)' }}>
              03 // Interactive Shell
            </p>
            <h2 className="font-serif-display text-[36px] leading-none sm:text-[42px]" style={{ color: 'var(--ink)' }}>
              Terminal
            </h2>
          </div>
          <span className="font-mono-code text-[11px]" style={{ color: 'var(--ink-muted)' }}>
            tab to autocomplete · ↑/↓ history
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div
          className="overflow-hidden rounded-2xl border shadow-xl"
          style={{ borderColor: 'var(--border-strong)', backgroundColor: '#080a0f' }}
          onClick={() => inputRef.current?.focus()}
        >
          {/* Terminal Window Chrome */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#10131c] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              <span className="ml-2 flex items-center gap-1.5 font-mono-code text-[11px] text-slate-400">
                <TerminalIcon className="h-3 w-3 text-[#9B5CFF]" />
                akshit@sec-lab:~/portfolio
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setLines(WELCOME_LINES)
              }}
              className="inline-flex items-center gap-1 rounded border border-white/10 px-2 py-0.5 font-mono-code text-[10px] text-slate-400 transition-colors hover:border-[#00D9FF]/50 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              reset
            </button>
          </div>

          {/* Output Area */}
          <div
            ref={scrollRef}
            className="h-[270px] space-y-1 overflow-y-auto px-4 py-4 font-mono-code text-[12px] leading-relaxed sm:text-[12.5px]"
          >
            {lines.map((line) => (
              <div
                key={line.id}
                className="whitespace-pre-wrap break-words"
                style={{ color: lineColor(line.type) }}
              >
                {line.text}
              </div>
            ))}
          </div>

          {/* Input Line */}
          <div className="flex items-center gap-2 border-t border-white/10 bg-[#0b0d14] px-4 py-3 font-mono-code text-[12.5px]">
            <span className="shrink-0 text-[#9B5CFF]">akshit@sec-lab</span>
            <span className="shrink-0 text-slate-500">:</span>
            <span className="shrink-0 text-[#00D9FF]">~</span>
            <span className="shrink-0 text-slate-400">$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help' or 'nmap akshit.dev'..."
              className="min-w-0 flex-1 bg-transparent pl-1 text-slate-100 placeholder-slate-500 caret-[#00D9FF] focus:outline-none"
              spellCheck={false}
              autoComplete="off"
              aria-label="Interactive terminal input"
            />
            <button
              type="button"
              onClick={() => runCommand(input)}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-white/10 text-slate-400 transition-colors hover:border-[#00D9FF] hover:text-[#00D9FF]"
              aria-label="Run command"
            >
              <CornerDownLeft className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Quick Command Chips */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 bg-[#0e1119] px-4 py-2.5">
            <span className="mr-1 inline-flex items-center gap-1 font-mono-code text-[10px] text-slate-500">
              <Sparkles className="h-3 w-3 text-[#9B5CFF]" />
              try:
            </span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  runCommand(cmd)
                }}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono-code text-[10.5px] text-slate-300 transition-colors hover:border-[#9B5CFF] hover:bg-[#9B5CFF]/15 hover:text-white"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
