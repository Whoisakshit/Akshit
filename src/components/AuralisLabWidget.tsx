import { useEffect, useRef, useState } from 'react'
import { Activity, Pause, Play, Radar, Volume2, VolumeX, Waves } from 'lucide-react'
import { Reveal } from './Reveal'

type LabMode = 'spectrogram' | 'radar'
type SignalKind = 'human' | 'cloned'

export function AuralisLabWidget() {
  const [mode, setMode] = useState<LabMode>('spectrogram')
  const [signal, setSignal] = useState<SignalKind>('human')
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const oscRef = useRef<OscillatorNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)

  // Manage optional subtle Web Audio synth tone when user presses play
  useEffect(() => {
    const stopAudio = () => {
      try {
        oscRef.current?.stop()
      } catch {
        // ignore if already stopped
      }
      oscRef.current = null
      gainRef.current = null
    }

    if (playing && !muted && mode === 'spectrogram') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx()
        const ctx = audioCtxRef.current
        if (ctx.state === 'suspended') ctx.resume()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = signal === 'human' ? 'sine' : 'sawtooth'
        osc.frequency.value = signal === 'human' ? 196 : 262
        gain.gain.value = signal === 'human' ? 0.025 : 0.015
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start()
        oscRef.current = osc
        gainRef.current = gain
      }
    } else {
      stopAudio()
    }

    return stopAudio
  }, [playing, muted, signal, mode])

  // Render interactive spectrogram / radar canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const t0 = performance.now()
    const draw = (now: number) => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      const t = ((now - t0) / 1000) * (playing ? 1.8 : 0.65)

      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#07090f'
      ctx.fillRect(0, 0, w, h)

      if (mode === 'spectrogram') {
        // Horizontal reference lines
        ctx.strokeStyle = 'rgba(255,255,255,0.05)'
        ctx.lineWidth = 1
        for (let y = 24; y < h; y += 28) {
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.lineTo(w, y)
          ctx.stroke()
        }

        // Frequency bars simulating natural vs synthetic harmonics
        const count = 44
        const gap = 3
        const barW = Math.max(2, (w - 32 - (count - 1) * gap) / count)
        for (let i = 0; i < count; i++) {
          const norm = i / count
          let energy = 0
          if (signal === 'human') {
            energy =
              Math.exp(-Math.pow((norm - 0.32) * 3.1, 2)) * 0.72 +
              Math.exp(-Math.pow((norm - 0.58) * 4.5, 2)) * 0.36 +
              Math.sin(t * 2.4 + i * 0.35) * 0.14 +
              0.12
          } else {
            // Spiky metallic spectral artifacts typical of cloned audio
            energy =
              Math.abs(Math.sin(t * 4.5 + i * 0.8)) * 0.58 +
              (i % 4 === 0 ? 0.32 : 0.06) +
              (norm > 0.68 ? 0.25 : 0)
          }
          energy = Math.max(0.06, Math.min(0.95, energy))
          const barH = energy * (h - 28)
          const x = 16 + i * (barW + gap)
          const y = h - 12 - barH

          const grad = ctx.createLinearGradient(x, y, x, h - 12)
          if (signal === 'human') {
            grad.addColorStop(0, '#00D9FF')
            grad.addColorStop(1, 'rgba(16, 185, 129, 0.35)')
          } else {
            grad.addColorStop(0, '#9B5CFF')
            grad.addColorStop(1, 'rgba(244, 63, 94, 0.45)')
          }
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.roundRect(x, y, barW, barH, 2)
          ctx.fill()
        }

        // Waveform overlay
        ctx.beginPath()
        for (let x = 0; x <= w; x += 4) {
          const u = x / w
          const y =
            h / 2 +
            (signal === 'human'
              ? Math.sin(u * 18 + t * 4) * 16 * Math.sin(u * Math.PI)
              : Math.sin(u * 42 + t * 8) * 10 + Math.cos(u * 90 - t * 6) * 6)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = signal === 'human' ? 'rgba(0,217,255,0.65)' : 'rgba(216,180,254,0.65)'
        ctx.lineWidth = 1.4
        ctx.stroke()
      } else {
        // Packet / Recon Radar Mode
        const cx = w / 2
        const cy = h / 2
        const rMax = Math.min(w, h) * 0.42

        ctx.strokeStyle = 'rgba(0, 217, 255, 0.16)'
        ctx.lineWidth = 1
        ;[0.33, 0.66, 1].forEach((f) => {
          ctx.beginPath()
          ctx.arc(cx, cy, rMax * f, 0, Math.PI * 2)
          ctx.stroke()
        })
        ctx.beginPath()
        ctx.moveTo(cx - rMax, cy)
        ctx.lineTo(cx + rMax, cy)
        ctx.moveTo(cx, cy - rMax)
        ctx.lineTo(cx, cy + rMax)
        ctx.stroke()

        // Sweep wedge
        const angle = (t * 1.4) % (Math.PI * 2)
        const sweepGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rMax)
        sweepGrad.addColorStop(0, 'rgba(0, 217, 255, 0.05)')
        sweepGrad.addColorStop(1, 'rgba(0, 217, 255, 0.34)')
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.arc(cx, cy, rMax, angle - 0.55, angle)
        ctx.closePath()
        ctx.fillStyle = sweepGrad
        ctx.fill()

        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(cx + Math.cos(angle) * rMax, cy + Math.sin(angle) * rMax)
        ctx.strokeStyle = '#00D9FF'
        ctx.lineWidth = 1.6
        ctx.stroke()

        // Simulated lab blips (purely visual demo)
        const blips = [
          { a: 0.9, d: 0.45, label: '443/tls' },
          { a: 2.3, d: 0.72, label: 'api:8000' },
          { a: 4.1, d: 0.58, label: 'sandbox' },
          { a: 5.2, d: 0.85, label: 'docker0' },
        ]
        blips.forEach((b) => {
          const bx = cx + Math.cos(b.a) * (rMax * b.d)
          const by = cy + Math.sin(b.a) * (rMax * b.d)
          const diff = Math.abs(((angle - b.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI)
          const glow = diff > Math.PI - 0.6 ? 1 : 0.35
          ctx.beginPath()
          ctx.arc(bx, by, 3.2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(155, 92, 255, ${glow})`
          ctx.fill()
          ctx.fillStyle = `rgba(226, 232, 240, ${glow * 0.85})`
          ctx.font = '9px JetBrains Mono, monospace'
          ctx.fillText(b.label, bx + 6, by + 3)
        })
      }

      animId = requestAnimationFrame(draw)
    }

    animId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [mode, signal, playing])

  return (
    <section className="px-5 py-8 sm:px-8 xl:px-0">
      <Reveal>
        <div
          className="overflow-hidden rounded-2xl border p-5 backdrop-blur-md sm:p-6"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--surface)',
          }}
        >
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono-code text-[10.5px] uppercase tracking-[0.14em]" style={{ color: 'var(--cyan)' }}>
                <Activity className="h-3.5 w-3.5" />
                Desk Artifact // Interactive Signal Lab
              </div>
              <p className="mt-1 text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
                Visual demo inspired by <strong style={{ color: 'var(--ink)' }}>Auralis</strong> audio anti-spoofing &amp; <strong style={{ color: 'var(--ink)' }}>PentAGI</strong> recon.
              </p>
            </div>

            {/* Mode Switcher */}
            <div
              className="inline-flex rounded-lg border p-0.5"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
            >
              <button
                onClick={() => setMode('spectrogram')}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-code text-[11px] transition-colors"
                style={{
                  backgroundColor: mode === 'spectrogram' ? 'var(--accent-soft)' : 'transparent',
                  color: mode === 'spectrogram' ? 'var(--accent)' : 'var(--ink-muted)',
                }}
              >
                <Waves className="h-3.5 w-3.5" />
                Spectrogram
              </button>
              <button
                onClick={() => setMode('radar')}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono-code text-[11px] transition-colors"
                style={{
                  backgroundColor: mode === 'radar' ? 'var(--cyan-soft)' : 'transparent',
                  color: mode === 'radar' ? 'var(--cyan)' : 'var(--ink-muted)',
                }}
              >
                <Radar className="h-3.5 w-3.5" />
                Radar
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-[var(--border)]">
            <canvas ref={canvasRef} className="block h-[155px] w-full sm:h-[175px]" />

            <div className="pointer-events-none absolute left-3 top-2.5 flex items-center gap-2 font-mono-code text-[10px]">
              <span
                className="rounded border border-white/10 bg-black/65 px-2 py-0.5 backdrop-blur-sm"
                style={{ color: signal === 'human' || mode === 'radar' ? '#00D9FF' : '#D8B4FE' }}
              >
                {mode === 'spectrogram'
                  ? signal === 'human'
                    ? 'profile: NATURAL_HARMONICS (demo)'
                    : 'profile: SYNTH_ARTIFACT (demo)'
                  : 'scope: LAB_LOOPBACK (visual demo)'}
              </span>
            </div>
          </div>

          {/* Controls row */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono-code text-[11px] font-medium transition-colors hover:border-[var(--cyan)]"
                style={{
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--bg)',
                  color: 'var(--ink)',
                }}
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    {mode === 'spectrogram' ? 'Pulse + Tone' : 'Boost Sweep'}
                  </>
                )}
              </button>

              {mode === 'spectrogram' && (
                <>
                  <button
                    onClick={() => setSignal((s) => (s === 'human' ? 'cloned' : 'human'))}
                    className="rounded-lg border px-3 py-1.5 font-mono-code text-[11px] transition-colors"
                    style={{
                      borderColor: signal === 'cloned' ? 'var(--accent)' : 'var(--emerald)',
                      backgroundColor: signal === 'cloned' ? 'var(--accent-soft)' : 'var(--emerald-soft)',
                      color: signal === 'cloned' ? 'var(--accent)' : 'var(--emerald)',
                    }}
                  >
                    Switch → {signal === 'human' ? 'Cloned Artifact' : 'Human Voice'}
                  </button>

                  <button
                    onClick={() => setMuted((m) => !m)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: muted ? 'var(--ink-muted)' : 'var(--cyan)',
                    }}
                    aria-label={muted ? 'Unmute audio synth' : 'Mute audio synth'}
                    title={muted ? 'Unmute' : 'Mute'}
                  >
                    {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                </>
              )}
            </div>

            <span className="font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
              client-side simulation · no microphone required
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
