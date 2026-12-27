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

            {/* Printable Resume Body (exact match to uploaded PDF resume) */}
            <div
              id="printable-resume"
              className="overflow-y-auto px-6 py-6 text-[12.5px] leading-relaxed sm:px-9"
              style={{ color: 'var(--ink)' }}
            >
              <div className="border-b pb-3.5 text-center" style={{ borderColor: 'var(--border-strong)' }}>
                <h2 className="font-serif-display text-4xl tracking-tight">AKSHIT KHURANA</h2>
                <p className="mt-1 text-[13px] font-medium" style={{ color: 'var(--accent)' }}>
                  Software Engineering Intern | Full-Stack Development | Cloud &amp; Cyber Security
                </p>
                <p className="mt-1 font-mono-code text-[10.5px]" style={{ color: 'var(--ink-secondary)' }}>
                  {PROFILE.location} · {PROFILE.contact.phone} · {PROFILE.contact.email}
                </p>
                <div className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono-code text-[10.5px]" style={{ color: 'var(--cyan)' }}>
                  <a href={PROFILE.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                    akshit-khurana.vercel.app <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                  <a href={PROFILE.contact.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                    github.com/Whoisakshit <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                  <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                    linkedin.com/in/akshit-khurana-ab052b326 <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-3.5">
                <h3 className="border-b pb-0.5 font-mono-code text-[10.5px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Summary
                </h3>
                <p className="mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
                  B.Tech Computer Science (Hons.) student specializing in Cyber Security (2028) building full-stack web applications (React, Flask, FastAPI, MySQL) and AI-powered security tools. AWS Cloud Practitioner and 4th-place national finalist at Grafest 2025 CTF seeking a Software Engineering Internship.
                </p>
              </div>

              {/* Education */}
              <div className="mt-3.5">
                <h3 className="border-b pb-0.5 font-mono-code text-[10.5px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Education
                </h3>
                <div className="mt-1.5 flex flex-wrap justify-between gap-1 font-semibold">
                  <span>{PROFILE.education.institution} — {PROFILE.education.campus}</span>
                  <span className="font-mono-code text-[10.5px] font-normal" style={{ color: 'var(--ink-muted)' }}>{PROFILE.education.period}</span>
                </div>
                <p style={{ color: 'var(--ink-secondary)' }}>
                  {PROFILE.education.degree} | <strong>CGPA: {PROFILE.education.cgpa}</strong>
                </p>
                <p className="mt-0.5 text-[11.5px] italic" style={{ color: 'var(--ink-muted)' }}>
                  Relevant Coursework: Data Structures &amp; Algorithms, Database Management Systems, Operating Systems, Computer Networks
                </p>
              </div>

              {/* Experience */}
              <div className="mt-3.5">
                <h3 className="border-b pb-0.5 font-mono-code text-[10.5px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Experience
                </h3>
                <div className="mt-1.5 flex flex-wrap justify-between gap-1 font-semibold">
                  <span>Vice Head, Cyber Security Club — Graphic Era Hill University</span>
                  <span className="font-mono-code text-[10.5px] font-normal" style={{ color: 'var(--ink-muted)' }}>Bhimtal, India</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-5" style={{ color: 'var(--ink-secondary)' }}>
                  <li>Co-lead club operations, technical sessions, and peer mentorship across network security, Linux hardening, and CTF problem-solving.</li>
                  <li>Coordinate team preparation and strategy for collegiate and national-level Capture The Flag (CTF) competitions.</li>
                </ul>
              </div>

              {/* Skills */}
              <div className="mt-3.5">
                <h3 className="border-b pb-0.5 font-mono-code text-[10.5px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Skills
                </h3>
                <div className="mt-1.5 space-y-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  <p><strong style={{ color: 'var(--ink)' }}>Languages:</strong> C++, Python, JavaScript, SQL</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Frameworks &amp; Web:</strong> React.js, Node.js, Flask, FastAPI, HTML5, CSS3, REST APIs</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Databases:</strong> MySQL, SQLite, MongoDB</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Cloud, DevOps &amp; Tools:</strong> AWS (Cloud Practitioner), Docker, Linux, Git, GitHub</p>
                  <p><strong style={{ color: 'var(--ink)' }}>Cybersecurity &amp; Core CS:</strong> Data Structures &amp; Algorithms, DBMS, Operating Systems, Computer Networks, Network Security, Penetration Testing, Linux Hardening</p>
                </div>
              </div>

              {/* Projects */}
              <div className="mt-3.5">
                <h3 className="border-b pb-0.5 font-mono-code text-[10.5px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Projects
                </h3>
                <div className="mt-2 space-y-3" style={{ color: 'var(--ink-secondary)' }}>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold" style={{ color: 'var(--ink)' }}>CampusOne: Unified Campus Operations System</p>
                      <a href="https://github.com/Whoisakshit/CampusOne" target="_blank" rel="noreferrer" className="font-mono-code text-[10px]" style={{ color: 'var(--cyan)' }}>github.com/Whoisakshit/CampusOne</a>
                    </div>
                    <p className="text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>React, Flask, MySQL</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[12px]">
                      <li>Engineered a full-stack campus operations web application using a React frontend, Flask REST backend, and centralized MySQL database.</li>
                      <li>Architected a unified relational schema across 9 modules: students, faculty, timetables and rooms, attendance, exams, events, complaints, inventory and maintenance, and analytics.</li>
                      <li>Enforced database normalization, primary/foreign key constraints, and multi-table SQL joins to maintain data integrity across all modules.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold" style={{ color: 'var(--ink)' }}>Auralis: Real-Time Voice Deepfake &amp; Impersonation Detection</p>
                      <a href="https://github.com/Whoisakshit/Auralis" target="_blank" rel="noreferrer" className="font-mono-code text-[10px]" style={{ color: 'var(--cyan)' }}>github.com/Whoisakshit/Auralis</a>
                    </div>
                    <p className="text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>Python, FastAPI, ONNX, SIP, SQLite, React</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[12px]">
                      <li>Engineered a dual-model voice anti-spoofing ensemble (60% XLS-R 300M deepfake classifier + 40% W2V2-AASIST ONNX) with STFT Wiener denoising, 80 Hz high-pass filtering, and a speech-activity gate outputting a 0–100 Speaker Trust Score.</li>
                      <li>Built an async UDP SIP Registrar/Proxy (:5060) for live MicroSIP–Linphone calls featuring RFC 3261 CANCEL branch matching, symmetric NAT patching, a LAN-only IP guard, and optional MD5 Digest Authentication.</li>
                      <li>Added EMA probability smoothing (alpha=0.45) with pulsing spoof alerts and audio chimes on consecutive FAKE detections (&lt;45% trust), live Hindi/English transcription (Google STT + offline Whisper fallback), and SQLite call history.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold" style={{ color: 'var(--ink)' }}>CTF Solver: Multi-Agent AI Framework</p>
                      <a href="https://github.com/Whoisakshit/ctf-solver" target="_blank" rel="noreferrer" className="font-mono-code text-[10px]" style={{ color: 'var(--cyan)' }}>github.com/Whoisakshit/ctf-solver</a>
                    </div>
                    <p className="text-[11px] italic" style={{ color: 'var(--ink-muted)' }}>Python, Docker, Claude, Codex, Gemini</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[12px]">
                      <li>Built an automated multi-agent AI framework for Capture The Flag (CTF) challenge solving by orchestrating 3 LLM agents (Claude, Codex, and Gemini).</li>
                      <li>Integrated agent orchestration with CTF tooling inside Docker-based sandboxed containers to isolate and execute automated challenge analysis safely.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Achievements & Certifications */}
              <div className="mt-3.5">
                <h3 className="border-b pb-0.5 font-mono-code text-[10.5px] font-semibold uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--accent)' }}>
                  Achievements &amp; Certifications
                </h3>
                <ul className="mt-1.5 list-disc space-y-0.5 pl-5" style={{ color: 'var(--ink-secondary)' }}>
                  <li><strong style={{ color: 'var(--ink)' }}>Grafest 2025 CTF — Graphic Era (Deemed to be University), Dehradun (May 2025):</strong> Secured 4th place nationwide while leading a 2-member team.</li>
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
