import { useEffect, useRef } from 'react'

interface BackgroundAnimationProps {
  theme: 'dark' | 'light'
}

interface DriftParticle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  alpha: number
  hue: 'purple' | 'cyan' | 'emerald'
}

interface StreamDrop {
  x: number
  y: number
  len: number
  speed: number
  alpha: number
  color: string
}

export function BackgroundAnimation({ theme }: BackgroundAnimationProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const themeRef = useRef(theme)
  const pointerRef = useRef({ x: 0.5, y: 0.35 })

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let w = window.innerWidth
    let h = window.innerHeight

    const particles: DriftParticle[] = Array.from({ length: 64 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.22 - 0.08,
      r: (i % 3) * 0.65 + 0.9,
      alpha: 0.2 + Math.random() * 0.5,
      hue: i % 3 === 0 ? 'purple' : i % 5 === 0 ? 'emerald' : 'cyan',
    }))

    const streams: StreamDrop[] = Array.from({ length: 18 }, (_, i) => ({
      x: ((i + 0.5) / 18) * w + (Math.random() - 0.5) * 40,
      y: Math.random() * h,
      len: 70 + Math.random() * 110,
      speed: 35 + Math.random() * 45,
      alpha: 0.07 + Math.random() * 0.12,
      color: i % 2 === 0 ? '#00D9FF' : '#9B5CFF',
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMouseMove = (e: MouseEvent) => {
      pointerRef.current.x = e.clientX / Math.max(w, 1)
      pointerRef.current.y = e.clientY / Math.max(h, 1)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    let last = performance.now()
    const t0 = last

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const t = (now - t0) / 1000
      const isDark = themeRef.current === 'dark'
      const px = pointerRef.current.x
      const py = pointerRef.current.y

      // Base fill
      ctx.fillStyle = isDark ? '#07090e' : '#f4f6fb'
      ctx.fillRect(0, 0, w, h)

      // Flowing ambient aurora blobs
      const drawOrb = (
        cx: number,
        cy: number,
        radius: number,
        rgbaInner: string,
      ) => {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
        g.addColorStop(0, rgbaInner)
        g.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }

      drawOrb(
        w * (0.18 + Math.sin(t * 0.22) * 0.08 + (px - 0.5) * 0.06),
        h * (0.22 + Math.cos(t * 0.18) * 0.08 + (py - 0.5) * 0.04),
        Math.max(w, h) * 0.48,
        isDark ? 'rgba(155, 92, 255, 0.16)' : 'rgba(124, 58, 237, 0.09)',
      )
      drawOrb(
        w * (0.82 + Math.cos(t * 0.2) * 0.09 - (px - 0.5) * 0.05),
        h * (0.34 + Math.sin(t * 0.25) * 0.1),
        Math.max(w, h) * 0.44,
        isDark ? 'rgba(0, 217, 255, 0.13)' : 'rgba(8, 145, 178, 0.08)',
      )
      drawOrb(
        w * (0.5 + Math.sin(t * 0.15 + 1.2) * 0.12),
        h * (0.82 + Math.cos(t * 0.21) * 0.07),
        Math.max(w, h) * 0.4,
        isDark ? 'rgba(16, 185, 129, 0.07)' : 'rgba(5, 150, 105, 0.05)',
      )

      // Subtle perspective cyber-grid wave lines across background
      ctx.save()
      ctx.lineWidth = 1
      const waveRows = 6
      for (let r = 0; r < waveRows; r++) {
        const baseY = (r + 0.6) * (h / waveRows)
        ctx.beginPath()
        for (let x = 0; x <= w; x += 28) {
          const u = x / Math.max(w, 1)
          const wave =
            Math.sin(u * 6 + t * (0.55 + r * 0.06) + r * 1.4) * 18 +
            Math.cos(u * 11 - t * 0.4 + r) * 8
          const y = baseY + wave
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = isDark
          ? r % 2 === 0
            ? 'rgba(155, 92, 255, 0.07)'
            : 'rgba(0, 217, 255, 0.06)'
          : r % 2 === 0
            ? 'rgba(124, 58, 237, 0.055)'
            : 'rgba(8, 145, 178, 0.045)'
        ctx.stroke()
      }
      ctx.restore()

      // Subtle vertical cyber data-stream streaks
      streams.forEach((s) => {
        s.y += s.speed * dt
        if (s.y - s.len > h) {
          s.y = -s.len
          s.x = Math.random() * w
        }
        const grad = ctx.createLinearGradient(s.x, s.y - s.len, s.x, s.y)
        grad.addColorStop(0, 'rgba(0,0,0,0)')
        grad.addColorStop(
          1,
          isDark
            ? s.color === '#00D9FF'
              ? `rgba(0, 217, 255, ${s.alpha})`
              : `rgba(155, 92, 255, ${s.alpha})`
            : `rgba(124, 58, 237, ${s.alpha * 0.55})`,
        )
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.2
        ctx.beginPath()
        ctx.moveTo(s.x, s.y - s.len)
        ctx.lineTo(s.x, s.y)
        ctx.stroke()
      })

      // Drifting constellation mesh particles
      const mx = px * w
      const my = py * h
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx * (dt * 60)
        p.y += p.vy * (dt * 60)
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < 135) {
            const a = (1 - dist / 135) * (isDark ? 0.14 : 0.08)
            ctx.strokeStyle = isDark ? `rgba(0, 217, 255, ${a})` : `rgba(124, 58, 237, ${a})`
            ctx.lineWidth = 0.7
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }

        // Gentle cursor connection
        const md = Math.hypot(p.x - mx, p.y - my)
        if (md < 150) {
          const a = (1 - md / 150) * (isDark ? 0.25 : 0.15)
          ctx.strokeStyle = isDark ? `rgba(155, 92, 255, ${a})` : `rgba(124, 58, 237, ${a})`
          ctx.lineWidth = 0.85
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mx, my)
          ctx.stroke()
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = isDark
          ? p.hue === 'purple'
            ? `rgba(155, 92, 255, ${p.alpha})`
            : p.hue === 'emerald'
              ? `rgba(16, 185, 129, ${p.alpha * 0.8})`
              : `rgba(0, 217, 255, ${p.alpha})`
          : p.hue === 'purple'
            ? `rgba(124, 58, 237, ${p.alpha * 0.45})`
            : `rgba(8, 145, 178, ${p.alpha * 0.4})`
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    // Respect prefers-reduced-motion
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      draw(performance.now())
    } else {
      animId = requestAnimationFrame(draw)
    }

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
