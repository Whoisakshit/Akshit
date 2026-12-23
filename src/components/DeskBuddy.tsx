import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const BUDDIES = [
  { name: 'Sentinel', color: '#9B5CFF', accent: '#00D9FF', line: 'All ports nominal.' },
  { name: 'Cipher', color: '#00D9FF', accent: '#9B5CFF', line: 'Encrypt everything.' },
  { name: 'Nova', color: '#10B981', accent: '#00D9FF', line: 'CTF ready!' },
  { name: 'Byte', color: '#F59E0B', accent: '#9B5CFF', line: 'Ship & harden.' },
  { name: 'Ghost', color: '#EC4899', accent: '#00D9FF', line: 'Zero-trust mode.' },
]

export function DeskBuddy() {
  const [idx, setIdx] = useState(0)
  const buddy = BUDDIES[idx]

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={buddy.name}
          initial={{ opacity: 0, y: 6, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.9 }}
          transition={{ duration: 0.18 }}
          className="mb-1.5 rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] font-medium whitespace-nowrap shadow-md"
          style={{
            borderColor: buddy.color,
            backgroundColor: 'var(--surface-elevated)',
            color: 'var(--ink)',
          }}
        >
          <span style={{ color: buddy.color }}>{buddy.name}:</span> {buddy.line}
        </motion.div>
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % BUDDIES.length)}
        className="group relative -mb-2.5 z-10 focus:outline-none"
        title="Click to cycle cyber desk buddy!"
        aria-label={`Desk buddy ${buddy.name} — click to switch`}
      >
        <motion.svg
          key={buddy.name}
          initial={{ y: -4, rotate: -6 }}
          animate={{ y: 0, rotate: 0 }}
          whileHover={{ y: -3, scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          width="52"
          height="36"
          viewBox="0 0 52 36"
          fill="none"
        >
          {/* Antenna */}
          <line x1="26" y1="8" x2="26" y2="2" stroke={buddy.accent} strokeWidth="2" strokeLinecap="round" />
          <circle cx="26" cy="2.5" r="2.2" fill={buddy.accent} />
          {/* Body */}
          <rect x="11" y="8" width="30" height="22" rx="9" fill={buddy.color} />
          {/* Visor */}
          <rect x="15" y="13" width="22" height="9" rx="4.5" fill="#0B0D12" />
          {/* Glowing Eyes */}
          <circle cx="22" cy="17.5" r="2.2" fill={buddy.accent} />
          <circle cx="30" cy="17.5" r="2.2" fill={buddy.accent} />
          {/* Tiny paws resting on the CTA button */}
          <rect x="14" y="27" width="8" height="6" rx="3" fill={buddy.color} stroke="#0B0D12" strokeWidth="1.2" />
          <rect x="30" y="27" width="8" height="6" rx="3" fill={buddy.color} stroke="#0B0D12" strokeWidth="1.2" />
        </motion.svg>
      </button>
    </div>
  )
}
