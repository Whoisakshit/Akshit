import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Keyboard, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { Reveal } from './Reveal'

const PROMPTS = [
  'sudo nmap -sV -sC -p- 10.10.10.42 --open -oN scan.txt && grep -i http scan.txt',
  'docker run --rm --network=sandbox ctf-solver python3 orchestrate.py --agents claude,codex,gemini',
  'wav2vec2 analyzes speech spectrograms to separate authentic human harmonics from cloned artifacts.',
  'select s.name, a.status from students s join attendance a on s.id = a.student_id where a.present = true;',
  'security is not a feature bolted on at the end; it is engineered into every container, route, and query.',
]

const MECH_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', '⌫'],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'"],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/'],
  ['SPACE'],
]

const DURATIONS = [15, 30, 60] as const
type KbStyle = 'mechanical' | 'slate'

export function TypingPlayground() {
  const [expanded, setExpanded] = useState(false)
  const [duration, setDuration] = useState<(typeof DURATIONS)[number]>(30)
  const [kbStyle, setKbStyle] = useState<KbStyle>('mechanical')
  const [promptIdx, setPromptIdx] = useState(0)
  const [typed, setTyped] = useState('')
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState<number>(30)
  const [finished, setFinished] = useState(false)
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [soundOn, setSoundOn] = useState(true)
  const [volume, setVolume] = useState(55)
  const [knobAngle, setKnobAngle] = useState(110)

  const inputRef = useRef<HTMLInputElement | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)

  const prompt = PROMPTS[promptIdx]

  const playClick = useCallback(() => {
    if (!soundOn || volume <= 0) return
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx()
      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') ctx.resume()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = kbStyle === 'mechanical' ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(kbStyle === 'mechanical' ? 320 + Math.random() * 90 : 520, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(kbStyle === 'mechanical' ? 95 : 180, ctx.currentTime + 0.035)
      const peak = (volume / 100) * (kbStyle === 'mechanical' ? 0.06 : 0.025)
      gain.gain.setValueAtTime(peak, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.05)
    } catch {
      // AudioContext blocked or unavailable
    }
  }, [soundOn, volume, kbStyle])

  const reset = useCallback(
    (nextPrompt = false) => {
      setTyped('')
      setStartedAt(null)
      setTimeLeft(duration)
      setFinished(false)
      if (nextPrompt) setPromptIdx((i) => (i + 1) % PROMPTS.length)
      setTimeout(() => inputRef.current?.focus(), 40)
    },
    [duration],
  )

  useEffect(() => {
    setTimeLeft(duration)
    setTyped('')
    setStartedAt(null)
    setFinished(false)
  }, [duration])

  useEffect(() => {
    if (!startedAt || finished) return
    const id = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000)
      const remaining = Math.max(0, duration - elapsed)
      setTimeLeft(remaining)
      if (remaining === 0) setFinished(true)
    }, 200)
    return () => clearInterval(id)
  }, [startedAt, finished, duration])

  const stats = useMemo(() => {
    let correct = 0
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === prompt[i]) correct++
    }
    const accuracy = typed.length === 0 ? 100 : Math.round((correct / typed.length) * 100)
    const elapsedSec = startedAt ? Math.max(1, duration - timeLeft) : 0
    const wpm = elapsedSec > 0 ? Math.round((correct / 5) / (elapsedSec / 60)) : 0
    return { wpm, accuracy, correct }
  }, [typed, prompt, startedAt, duration, timeLeft])

  const handleChar = (nextVal: string) => {
    if (finished) return
    if (!startedAt && nextVal.length > 0) setStartedAt(Date.now())
    if (nextVal.length <= prompt.length) {
      setTyped(nextVal)
      playClick()
      if (nextVal.length === prompt.length) {
        setFinished(true)
      }
    }
  }

  const pressVirtualKey = (key: string) => {
    if (finished) return
    const flash = key.toUpperCase()
    setActiveKey(flash)
    setTimeout(() => setActiveKey((k) => (k === flash ? null : k)), 110)

    if (key === '⌫') {
      handleChar(typed.slice(0, -1))
    } else if (key === 'SPACE') {
      handleChar(typed + ' ')
    } else {
      handleChar(typed + key.toLowerCase())
    }
    inputRef.current?.focus()
  }

  const spinKnob = () => {
    const nextVol = volume >= 100 ? 0 : volume + 20
    setVolume(nextVol)
    setSoundOn(nextVol > 0)
    setKnobAngle((a) => a + 45)
  }

  return (
    <section className="full-bleed-rule px-5 py-14 sm:px-8">
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="mb-1 font-mono-code text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
              Desk Artifact // Input Lab
            </p>
            <h2 className="font-serif-display text-[36px] leading-none sm:text-[42px]" style={{ color: 'var(--ink)' }}>
              Typing playground
            </h2>
          </div>

          <button
            onClick={() => {
              setExpanded((v) => !v)
              if (!expanded) setTimeout(() => inputRef.current?.focus(), 160)
            }}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono-code text-[11.5px] font-medium transition-colors hover:border-[var(--cyan)]"
            style={{
              borderColor: expanded ? 'var(--accent)' : 'var(--border-strong)',
              backgroundColor: expanded ? 'var(--accent-soft)' : 'var(--surface)',
              color: 'var(--ink)',
            }}
          >
            <Keyboard className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />
            {expanded ? 'Close keyboard' : 'Try the keyboard'}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </Reveal>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className="mt-5 rounded-2xl border p-4 backdrop-blur-md sm:p-6"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--surface)' }}
            >
              {/* Toolbar */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                {/* Duration */}
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="inline-flex rounded-lg border p-0.5"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                  >
                    {DURATIONS.map((d) => (
                      <button
                        key={d}
                        onClick={() => setDuration(d)}
                        className="rounded-md px-2.5 py-1 font-mono-code text-[11px] transition-colors"
                        style={{
                          backgroundColor: duration === d ? 'var(--accent-soft)' : 'transparent',
                          color: duration === d ? 'var(--accent)' : 'var(--ink-muted)',
                        }}
                      >
                        {d}s
                      </button>
                    ))}
                  </div>

                  {/* Keyboard style switcher */}
                  <div
                    className="inline-flex rounded-lg border p-0.5"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
                  >
                    {(['mechanical', 'slate'] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setKbStyle(s)}
                        className="rounded-md px-2.5 py-1 font-mono-code text-[10.5px] capitalize transition-colors"
                        style={{
                          backgroundColor: kbStyle === s ? 'var(--cyan-soft)' : 'transparent',
                          color: kbStyle === s ? 'var(--cyan)' : 'var(--ink-muted)',
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  {/* Sound */}
                  <button
                    onClick={() => setSoundOn((v) => !v)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: soundOn ? 'var(--cyan)' : 'var(--ink-muted)',
                    }}
                    aria-label={soundOn ? 'Mute keyclick sound' : 'Enable keyclick sound'}
                  >
                    {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {/* Live Stats + Restart */}
                <div className="flex items-center gap-4 font-mono-code text-[12px]">
                  <span>
                    <strong style={{ color: 'var(--cyan)' }}>{stats.wpm}</strong>{' '}
                    <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>WPM</span>
                  </span>
                  <span>
                    <strong style={{ color: 'var(--emerald)' }}>{stats.accuracy}%</strong>{' '}
                    <span className="text-[10px]" style={{ color: 'var(--ink-muted)' }}>ACC</span>
                  </span>
                  <span>
                    <strong style={{ color: 'var(--accent)' }}>{timeLeft}s</strong>
                  </span>
                  <button
                    onClick={() => reset(true)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:border-[var(--cyan)]"
                    style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
                    title="Next prompt / Restart"
                    aria-label="Restart typing test"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Prompt Display (Click to focus) */}
              <div
                onClick={() => inputRef.current?.focus()}
                className="relative cursor-text rounded-xl border p-4 font-mono-code text-[13.5px] leading-relaxed tracking-wide sm:text-[15px]"
                style={{
                  borderColor: finished ? 'var(--emerald)' : 'var(--border-strong)',
                  backgroundColor: 'var(--bg)',
                }}
              >
                <input
                  ref={inputRef}
                  value={typed}
                  onChange={(e) => handleChar(e.target.value)}
                  onKeyDown={(e) => {
                    const key = e.key === ' ' ? 'SPACE' : e.key === 'Backspace' ? '⌫' : e.key.toUpperCase()
                    setActiveKey(key)
                    setTimeout(() => setActiveKey((k) => (k === key ? null : k)), 120)
                  }}
                  className="sr-only"
                  aria-label="Type the cybersecurity prompt"
                  autoComplete="off"
                  spellCheck={false}
                />
                <div className="select-none break-words">
                  {prompt.split('').map((ch, i) => {
                    let color = 'var(--ink-muted)'
                    let bg = 'transparent'
                    if (i < typed.length) {
                      if (typed[i] === ch) {
                        color = 'var(--ink)'
                      } else {
                        color = '#fb7185'
                        bg = 'rgba(251,113,133,0.18)'
                      }
                    }
                    const isCursor = i === typed.length && !finished
                    return (
                      <span
                        key={i}
                        className={isCursor ? 'border-l-2 border-[#00D9FF]' : ''}
                        style={{ color, backgroundColor: bg }}
                      >
                        {ch}
                      </span>
                    )
                  })}
                </div>
                {finished && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[12px]" style={{ borderColor: 'var(--border)' }}>
                    <span style={{ color: 'var(--emerald)' }}>
                      Complete — {stats.wpm} WPM at {stats.accuracy}% accuracy.
                    </span>
                    <button
                      onClick={() => reset(true)}
                      className="rounded-md px-2.5 py-1 text-[11px] font-medium text-white"
                      style={{ background: 'linear-gradient(135deg, var(--accent), var(--cyan))' }}
                    >
                      Try next prompt →
                    </button>
                  </div>
                )}
              </div>

              {/* Interactive Visual Keyboard */}
              <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div
                  className={`flex-1 rounded-xl border p-2.5 sm:p-3 ${
                    kbStyle === 'mechanical'
                      ? 'bg-[#0b0e15]'
                      : 'bg-gradient-to-b from-slate-200 to-slate-300 dark:from-[#171b24] dark:to-[#11141c]'
                  }`}
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="space-y-1.5">
                    {MECH_ROWS.map((row, ri) => (
                      <div key={ri} className="flex justify-center gap-1 sm:gap-1.5">
                        {row.map((key) => {
                          const isSpace = key === 'SPACE'
                          const isWide = key === '⌫'
                          const pressed = activeKey === key.toUpperCase()
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => pressVirtualKey(key)}
                              className={`flex h-7 items-center justify-center rounded-md border font-mono-code text-[9.5px] font-semibold transition-all select-none sm:h-8 sm:text-[10.5px] ${
                                isSpace ? 'w-36 sm:w-52' : isWide ? 'w-10 sm:w-12' : 'w-6 sm:w-8'
                              } ${pressed ? 'translate-y-[2px]' : ''}`}
                              style={{
                                borderColor: pressed
                                  ? '#00D9FF'
                                  : kbStyle === 'mechanical'
                                    ? 'rgba(255,255,255,0.12)'
                                    : 'rgba(148,163,184,0.35)',
                                backgroundColor: pressed
                                  ? 'rgba(155,92,255,0.45)'
                                  : kbStyle === 'mechanical'
                                    ? '#171b27'
                                    : 'rgba(255,255,255,0.08)',
                                color: pressed
                                  ? '#FFFFFF'
                                  : kbStyle === 'mechanical'
                                    ? '#E2E8F0'
                                    : 'var(--ink)',
                                boxShadow: pressed
                                  ? '0 0 12px rgba(0,217,255,0.45)'
                                  : kbStyle === 'mechanical'
                                    ? '0 2px 0 rgba(0,0,0,0.65)'
                                    : '0 1px 0 rgba(0,0,0,0.2)',
                              }}
                            >
                              {isSpace ? 'space' : key}
                            </button>
                          )
                        })}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rotary Volume Knob (Mechanical) or Reset Touch Key (Slate) */}
                {kbStyle === 'mechanical' ? (
                  <div className="flex flex-col items-center gap-1.5 sm:pl-1">
                    <button
                      type="button"
                      onClick={spinKnob}
                      className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-lg transition-transform hover:scale-105"
                      style={{
                        borderColor: '#d4af37',
                        background: 'radial-gradient(circle at 35% 30%, #f5d88c, #9a7424 70%, #5c4310)',
                        transform: `rotate(${knobAngle}deg)`,
                      }}
                      title={`Click to adjust click volume (${volume}%)`}
                      aria-label={`Volume knob at ${volume}%`}
                    >
                      <span className="h-3.5 w-1 -translate-y-2.5 rounded-full bg-[#0b0d12]" />
                    </button>
                    <span className="font-mono-code text-[9.5px]" style={{ color: 'var(--ink-muted)' }}>
                      vol {volume}%
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => reset(true)}
                    className="flex h-12 flex-col items-center justify-center rounded-xl border px-3 font-mono-code text-[9.5px] transition-colors hover:border-[var(--cyan)]"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--cyan)',
                    }}
                    title="Reset typing prompt"
                  >
                    <RotateCcw className="mb-0.5 h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
