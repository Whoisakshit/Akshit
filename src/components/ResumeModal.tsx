import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Printer, X } from 'lucide-react'
import { PROFILE } from '../data/profile'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Akshit Khurana interactive resume"
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--surface)',
            }}
          >
            {/* Toolbar */}
            <div className="no-print flex items-center justify-between border-b px-5 py-3" style={{ borderColor: 'var(--border)' }}>
              <span className="font-mono-code text-xs" style={{ color: 'var(--ink-secondary)' }}>
                resume // <strong style={{ color: 'var(--ink)' }}>akshit_khurana.pdf</strong>
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono-code text-[11px] font-medium text-white transition-opacity hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, var(--accent), var(--cyan))' }}
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  onClick={onClose}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border"
                  style={{ borderColor: 'var(--border)', color: 'var(--ink)' }}
                  aria-label="Close resume"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div
              id="printable-resume"
              className="overflow-y-auto px-6 py-6 text-[13px] leading-relaxed sm:px-9"
              style={{ color: 'var(--ink)' }}
            >
              <div className="border-b pb-4 text-center" style={{ borderColor: 'var(--border-strong)' }}>
                <h2 className="font-serif-display text-4xl tracking-tight">AKSHIT KHURANA</h2>
                <p className="mt-1 text-[13px] font-medium" style={{ color: 'var(--accent)' }}>
                  Software Engineering Intern | Full-Stack Development | Cloud &amp; Cyber Security
                </p>
                <p className="mt-1.5 font-mono-code text-[11px]" style={{ color: 'var(--ink-secondary)' }}>
                  {PROFILE.location} · {PROFILE.contact.phone} · {PROFILE.contact.email}
                </p>
                <div className="mt-1 flex justify-center gap-4 font-mono-code text-[11px]" style={{ color: 'var(--cyan)' }}>
                  <a href={PROFILE.contact.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                    github.com/Whoisakshit <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                  <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                    linkedin.com/in/akshit-khurana-ab052b326 <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-4">
                <h3 className="border-b pb-1 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Summary
                </h3>
                <p className="mt-2" style={{ color: 'var(--ink-secondary)' }}>
                  B.Tech Computer Science (Hons.) student specializing in Cyber Security (2028) building full-stack web applications (React, Flask, MySQL) and Dockerized multi-agent AI tools. AWS Cloud Practitioner and 4th-place national CTF finalist seeking a Software Engineering / Cybersecurity Internship.
                </p>
              </div>

              {/* Education */}
              <div className="mt-4">
                <h3 className="border-b pb-1 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Education
                </h3>
                <div className="mt-2 flex flex-wrap justify-between gap-1 font-semibold">
                  <span>{PROFILE.education.institution} — {PROFILE.education.campus}</span>
                  <span className="font-mono-code text-[11px] font-normal" style={{ color: 'var(--ink-muted)' }}>{PROFILE.education.period}</span>
                </div>
                <p style={{ color: 'var(--ink-secondary)' }}>
                  {PROFILE.education.degree} | <strong>CGPA: {PROFILE.education.cgpa}</strong>
                </p>
                <p className="mt-0.5 text-[12px] italic" style={{ color: 'var(--ink-muted)' }}>
                  Relevant Coursework: {PROFILE.education.coursework.join(', ')}
                </p>
              </div>

              {/* Experience */}
              <div className="mt-4">
                <h3 className="border-b pb-1 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Experience
                </h3>
                <div className="mt-2 flex flex-wrap justify-between gap-1 font-semibold">
                  <span>Vice Head, Cyber Security Club — Graphic Era Hill University</span>
                  <span className="font-mono-code text-[11px] font-normal" style={{ color: 'var(--ink-muted)' }}>Bhimtal, India</span>
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-5" style={{ color: 'var(--ink-secondary)' }}>
                  <li>Co-lead club operations, technical sessions, and peer mentorship across network security, Linux hardening, and CTF problem-solving.</li>
                  <li>Coordinate team preparation and strategy for collegiate and national-level Capture The Flag (CTF) competitions.</li>
                </ul>
              </div>

              {/* Skills */}
              <div className="mt-4">
                <h3 className="border-b pb-1 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Skills
                </h3>
                <div className="mt-2 space-y-1" style={{ color: 'var(--ink-secondary)' }}>
                  <p><strong style={{ color: 'var(--ink)' }}>Languages:</strong> C++, Python, JavaScript, Java, SQL, Go</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Frameworks &amp; Web:</strong> React.js, Node.js, Flask, FastAPI, HTML5, CSS3, REST APIs</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Databases:</strong> MySQL, MongoDB</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Cloud, DevOps &amp; Tools:</strong> AWS (Cloud Practitioner), Docker, Linux, Kali Linux, Git, GitHub, Nmap, Burp Suite, Wireshark, Gobuster, VMware</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Cybersecurity &amp; Core CS:</strong> DSA, DBMS, Operating Systems, Computer Networks, Network Security, Penetration Testing, Linux Hardening, OWASP (XSS/SQLi/CSRF)</p>
                </div>
              </div>

              {/* Projects */}
              <div className="mt-4">
                <h3 className="border-b pb-1 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Key Projects
                </h3>
                <div className="mt-2 space-y-3" style={{ color: 'var(--ink-secondary)' }}>
                  <div>
                    <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                      CampusOne: Unified Campus Operations System <span className="font-mono-code text-[11px] font-normal" style={{ color: 'var(--cyan)' }}>| React, Flask, MySQL</span>
                    </p>
                    <p className="text-[12.5px]">Full-stack campus platform across 9 normalized relational modules (students, faculty, timetables, attendance, exams, events, complaints, inventory, analytics) enforcing strict FK integrity and multi-table SQL joins.</p>
                  </div>
                  <div>
                    <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                      CTF Solver: Multi-Agent AI Framework <span className="font-mono-code text-[11px] font-normal" style={{ color: 'var(--cyan)' }}>| Docker, Claude, Codex, Gemini</span>
                    </p>
                    <p className="text-[12.5px]">Automated multi-agent AI framework orchestrating 3 LLM agents inside isolated Docker sandboxes to safely run CTF challenge analysis and security tooling.</p>
                  </div>
                  <div>
                    <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                      Auralis: AI Voice Cloning Detection <span className="font-mono-code text-[11px] font-normal" style={{ color: 'var(--cyan)' }}>| Python, FastAPI, Wav2Vec2, MongoDB</span>
                    </p>
                    <p className="text-[12.5px]">Audio deepfake classifier with confidence scoring, spectrogram visualization, and live voice testing exploring XLS-R and AASIST anti-spoofing models.</p>
                  </div>
                  <div>
                    <p className="font-semibold" style={{ color: 'var(--ink)' }}>
                      Route Optimizer <span className="font-mono-code text-[11px] font-normal" style={{ color: 'var(--cyan)' }}>| C++, HTML, CSS, JavaScript</span>
                    </p>
                    <p className="text-[12.5px]">Interactive shortest-path visualization comparing Dijkstra, Bellman-Ford, and A* Search algorithms.</p>
                  </div>
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div className="mt-4">
                <h3 className="border-b pb-1 font-mono-code text-[11px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Achievements &amp; Certifications
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-5" style={{ color: 'var(--ink-secondary)' }}>
                  <li><strong style={{ color: 'var(--ink)' }}>National-Level CTF Competition:</strong> Secured 4th place nationwide while leading a 2-member team.</li>
                  <li><strong style={{ color: 'var(--ink)' }}>AWS Certified Cloud Practitioner:</strong> Amazon Web Services (AWS).</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
