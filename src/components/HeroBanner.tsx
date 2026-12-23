import { useEffect, useRef } from 'react'
import { Radio, ShieldCheck } from 'lucide-react'

interface HeroBannerProps {
  theme: 'dark' | 'light'
}

export function HeroBanner({ theme }: HeroBannerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pointerRef = useRef({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let w = 0
    let h = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Deterministic star / constellation nodes
    const nodes = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 73 + 19) % 100) / 100,
      y: ((i * 41 + 11) % 62) / 100,
      r: (i % 3) * 0.6 + 0.9,
      speed: (i % 5) * 0.0007 + 0.0006,
      phase: i * 1.1,
    }))

    const start = performance.now()

    const render = (now: number) => {
      const t = (now - start) / 1000
      const isDark = theme === 'dark'
      const px = pointerRef.current.x
      const py = pointerRef.current.y

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, h)
      if (isDark) {
        sky.addColorStop(0, '#07080f')
        sky.addColorStop(0.55, '#121029')
        sky.addColorStop(1, '#1a1236')
      } else {
        sky.addColorStop(0, '#e6eeff')
        sky.addColorStop(0.55, '#f0ecff')
        sky.addColorStop(1, '#dfe7fa')
      }
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, w, h)

      // Ambient radial glow behind mountains
      const orbX = w * (0.68 + (px - 0.5) * 0.08)
      const orbY = h * (0.34 + (py - 0.5) * 0.08)
      const orb = ctx.createRadialGradient(orbX, orbY, 4, orbX, orbY, w * 0.34)
      if (isDark) {
        orb.addColorStop(0, 'rgba(0, 217, 255, 0.24)')
        orb.addColorStop(0.45, 'rgba(155, 92, 255, 0.16)')
        orb.addColorStop(1, 'rgba(0, 0, 0, 0)')
      } else {
        orb.addColorStop(0, 'rgba(124, 58, 237, 0.18)')
        orb.addColorStop(0.5, 'rgba(8, 145, 178, 0.12)')
        orb.addColorStop(1, 'rgba(255, 255, 255, 0)')
      }
      ctx.fillStyle = orb
      ctx.fillRect(0, 0, w, h)

      // Subtle blueprint grid overlay
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.035)' : 'rgba(15,18,25,0.045)'
      ctx.lineWidth = 1
      const step = 34
      for (let x = 0; x < w; x += step) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Celestial disc (Moon / Sun)
      ctx.beginPath()
      ctx.arc(orbX, orbY, isDark ? 16 : 22, 0, Math.PI * 2)
      ctx.fillStyle = isDark ? 'rgba(220, 240, 255, 0.85)' : 'rgba(124, 58, 237, 0.16)'
      ctx.fill()
      if (!isDark) {
        ctx.strokeStyle = 'rgba(124, 58, 237, 0.35)'
        ctx.lineWidth = 1.2
        ctx.stroke()
      }

      // Constellation network links
      ctx.lineWidth = 0.75
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        const ax = a.x * w + Math.sin(t * 0.4 + a.phase) * 5 + (px - 0.5) * 14
        const ay = a.y * h + Math.cos(t * 0.35 + a.phase) * 3 + (py - 0.5) * 8

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const bx = b.x * w + Math.sin(t * 0.4 + b.phase) * 5 + (px - 0.5) * 14
          const by = b.y * h + Math.cos(t * 0.35 + b.phase) * 3 + (py - 0.5) * 8
          const dist = Math.hypot(ax - bx, ay - by)
          if (dist < 105) {
            const alpha = (1 - dist / 105) * (isDark ? 0.24 : 0.16)
            ctx.strokeStyle = isDark ? `rgba(0, 217, 255, ${alpha})` : `rgba(124, 58, 237, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.stroke()
          }
        }

        const pulse = 0.55 + Math.sin(t * 2.2 + a.phase) * 0.4
        ctx.beginPath()
        ctx.arc(ax, ay, a.r, 0, Math.PI * 2)
        ctx.fillStyle =
          i % 3 === 0
            ? isDark
              ? `rgba(155, 92, 255, ${0.45 + pulse * 0.5})`
              : `rgba(124, 58, 237, ${0.35 + pulse * 0.4})`
            : isDark
              ? `rgba(0, 217, 255, ${0.35 + pulse * 0.55})`
              : `rgba(8, 145, 178, ${0.3 + pulse * 0.4})`
        ctx.fill()
      }

      // Layered Himalayan / Bhimtal ridge silhouettes
      const drawRidge = (
        points: number[],
        fill: string,
        stroke: string,
        parallax: number,
      ) => {
        ctx.beginPath()
        ctx.moveTo(-20, h + 10)
        const count = points.length
        for (let i = 0; i < count; i++) {
          const x = (i / (count - 1)) * (w + 40) - 20 + (px - 0.5) * parallax
          const y = points[i] * h
          ctx.lineTo(x, y)
        }
        ctx.lineTo(w + 20, h + 10)
        ctx.closePath()
        ctx.fillStyle = fill
        ctx.fill()
        ctx.strokeStyle = stroke
        ctx.lineWidth = 1
        ctx.stroke()
      }

      drawRidge(
        [0.72, 0.62, 0.68, 0.52, 0.59, 0.46, 0.58, 0.49, 0.63, 0.55, 0.68],
        isDark ? 'rgba(28, 21, 56, 0.85)' : 'rgba(196, 185, 240, 0.55)',
        isDark ? 'rgba(155, 92, 255, 0.35)' : 'rgba(124, 58, 237, 0.25)',
        -10,
      )
      drawRidge(
        [0.82, 0.72, 0.77, 0.64, 0.71, 0.6, 0.73, 0.67, 0.78, 0.71, 0.81],
        isDark ? 'rgba(16, 19, 34, 0.94)' : 'rgba(165, 195, 224, 0.48)',
        isDark ? 'rgba(0, 217, 255, 0.32)' : 'rgba(8, 145, 178, 0.28)',
        -18,
      )
      drawRidge(
        [0.9, 0.83, 0.86, 0.79, 0.84, 0.78, 0.86, 0.81, 0.89, 0.84, 0.9],
        isDark ? '#0d1018' : 'rgba(222, 228, 242, 0.95)',
        isDark ? 'rgba(155, 92, 255, 0.24)' : 'rgba(15, 18, 25, 0.08)',
        -26,
      )

      // Animated signal pulse rings from left ridge beacon
      const beaconX = w * 0.27 + (px - 0.5) * -18
      const beaconY = h * 0.69
      for (let k = 0; k < 3; k++) {
        const progress = ((t * 0.42 + k * 0.33) % 1)
        const rad = 6 + progress * 90
        ctx.beginPath()
        ctx.arc(beaconX, beaconY, rad, 0, Math.PI * 2)
        ctx.strokeStyle = isDark
          ? `rgba(0, 217, 255, ${(1 - progress) * 0.38})`
          : `rgba(8, 145, 178, ${(1 - progress) * 0.32})`
        ctx.lineWidth = 1.2
        ctx.stroke()
      }

      // Beacon core + mast
      ctx.beginPath()
      ctx.moveTo(beaconX, beaconY)
      ctx.lineTo(beaconX, beaconY + 28)
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.4)' : 'rgba(15,18,25,0.3)'
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(beaconX, beaconY, 3, 0, Math.PI * 2)
      ctx.fillStyle = isDark ? '#00D9FF' : '#0891B2'
      ctx.fill()

      // Traveling signal arc from Bhimtal beacon to moon/relay
      const ctrlX = (beaconX + orbX) / 2
      const ctrlY = Math.min(beaconY, orbY) - 48
      ctx.beginPath()
      ctx.setLineDash([4, 5])
      ctx.moveTo(beaconX, beaconY)
      ctx.quadraticCurveTo(ctrlX, ctrlY, orbX, orbY)
      ctx.strokeStyle = isDark ? 'rgba(155, 92, 255, 0.35)' : 'rgba(124, 58, 237, 0.25)'
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.setLineDash([])

      // Moving packet dot along the curve
      const u = (t * 0.25) % 1
      const qx = (1 - u) * (1 - u) * beaconX + 2 * (1 - u) * u * ctrlX + u * u * orbX
      const qy = (1 - u) * (1 - u) * beaconY + 2 * (1 - u) * u * ctrlY + u * u * orbY
      ctx.beginPath()
      ctx.arc(qx, qy, 2.8, 0, Math.PI * 2)
      ctx.fillStyle = isDark ? '#00D9FF' : '#7C3AED'
      ctx.fill()

      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [theme])

  return (
    <div
      className="group relative h-[185px] w-full overflow-hidden rounded-xl border sm:h-[225px]"
      style={{ borderColor: 'var(--border-strong)' }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        }
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Subtle corner scanline */}
      <div
        className="terminal-scanline pointer-events-none absolute inset-x-0 top-0 h-12 opacity-20"
        style={{
          background:
            theme === 'dark'
              ? 'linear-gradient(180deg, transparent, rgba(0,217,255,0.22), transparent)'
              : 'linear-gradient(180deg, transparent, rgba(124,58,237,0.14), transparent)',
        }}
      />

      {/* Minimal top overlay badges */}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-code text-[10px] backdrop-blur-md"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: theme === 'dark' ? 'rgba(11,13,18,0.65)' : 'rgba(255,255,255,0.75)',
            color: 'var(--ink)',
          }}
        >
          <Radio className="h-3 w-3" style={{ color: 'var(--cyan)' }} />
          29.344° N, 79.564° E · Bhimtal
        </span>

        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-code text-[10px] backdrop-blur-md"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: theme === 'dark' ? 'rgba(11,13,18,0.65)' : 'rgba(255,255,255,0.75)',
            color: 'var(--ink-secondary)',
          }}
        >
          <ShieldCheck className="h-3 w-3" style={{ color: 'var(--accent)' }} />
          sec-lab // {theme === 'dark' ? 'night_ops' : 'blueprint'}
        </span>
      </div>

      {/* Bottom tagline strip */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-4 pb-3 pt-8"
        style={{
          background:
            theme === 'dark'
              ? 'linear-gradient(180deg, transparent, rgba(11,13,18,0.75))'
              : 'linear-gradient(180deg, transparent, rgba(246,247,251,0.75))',
        }}
      >
        <span className="font-mono-code text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--ink-secondary)' }}>
          ai × offensive security × systems
        </span>
        <span className="hidden font-mono-code text-[10px] sm:inline" style={{ color: 'var(--cyan)' }}>
          [signal: nominal]
        </span>
      </div>
    </div>
  )
}
