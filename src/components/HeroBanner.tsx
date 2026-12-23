import { useCallback, useEffect, useRef, useState } from 'react'
import { Crosshair, Heart, Radio, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react'

interface HeroBannerProps {
  theme: 'dark' | 'light'
}

type BannerMode = 'sandbox' | 'game'

interface StarNode {
  x: number // normalized 0..1
  y: number // normalized 0..1
  vx: number
  vy: number
  r: number
  phase: number
  custom?: boolean
}

interface Ripple {
  x: number
  y: number
  r: number
  maxR: number
  color: string
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  color: string
  r: number
}

interface RoguePacket {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  r: number
  color: string
  hue: 'amber' | 'rose'
}

interface LaserBeam {
  x1: number
  y1: number
  x2: number
  y2: number
  life: number
  color: string
}

const MAX_NODES = 85

function createInitialNodes(): StarNode[] {
  return Array.from({ length: 38 }, (_, i) => ({
    x: ((i * 73 + 19) % 100) / 100,
    y: ((i * 41 + 11) % 60) / 100 + 0.04,
    vx: (((i * 17) % 10) - 5) * 0.000018,
    vy: (((i * 23) % 10) - 5) * 0.000012,
    r: (i % 3) * 0.65 + 1.0,
    phase: i * 1.1,
  }))
}

export function HeroBanner({ theme }: HeroBannerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false, down: false })
  const nodesRef = useRef<StarNode[]>(createInitialNodes())
  const ripplesRef = useRef<Ripple[]>([])
  const particlesRef = useRef<Particle[]>([])
  const roguesRef = useRef<RoguePacket[]>([])
  const lasersRef = useRef<LaserBeam[]>([])
  const rogueIdRef = useRef(1)
  const spawnTimerRef = useRef(0)
  const sizeRef = useRef({ w: 800, h: 250 })
  const lastDragDropRef = useRef(0)
  const themeRef = useRef(theme)
  const modeRef = useRef<BannerMode>('sandbox')
  const soundRef = useRef(true)
  const audioCtxRef = useRef<AudioContext | null>(null)

  const [mode, setMode] = useState<BannerMode>('sandbox')
  const [soundOn, setSoundOn] = useState(true)
  const [nodeCount, setNodeCount] = useState(38)
  const [pingCount, setPingCount] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [lives, setLives] = useState(3)
  const [gameOver, setGameOver] = useState(false)
  const [bestScore, setBestScore] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = Number(window.localStorage.getItem('akshit-hero-best') || '0')
      return Number.isFinite(saved) ? saved : 0
    }
    return 0
  })

  const scoreRef = useRef(0)
  const streakRef = useRef(0)
  const livesRef = useRef(3)
  const gameOverRef = useRef(false)
  const bestRef = useRef(bestScore)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])
  useEffect(() => {
    modeRef.current = mode
  }, [mode])
  useEffect(() => {
    soundRef.current = soundOn
  }, [soundOn])
  useEffect(() => {
    bestRef.current = bestScore
  }, [bestScore])

  const playTone = useCallback((freq: number, endFreq: number, dur = 0.11, type: OscillatorType = 'sine', vol = 0.04) => {
    if (!soundRef.current) return
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx()
      const ctx = audioCtxRef.current
      if (ctx.state === 'suspended') ctx.resume()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = type
      osc.frequency.setValueAtTime(freq, ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + dur)
      gain.gain.setValueAtTime(vol, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + dur + 0.01)
    } catch {
      // ignore audio context block
    }
  }, [])

  const spawnBurst = useCallback((x: number, y: number, color: string, count = 12) => {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4
      const spd = 45 + Math.random() * 115
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.4 + Math.random() * 0.35,
        color,
        r: 1.4 + Math.random() * 1.8,
      })
    }
  }, [])

  const triggerBeaconPulse = useCallback(() => {
    const { w, h } = sizeRef.current
    const bx = w * 0.27
    const by = h * 0.69
    ripplesRef.current.push({
      x: bx,
      y: by,
      r: 4,
      maxR: Math.max(w * 0.4, 240),
      color: themeRef.current === 'dark' ? '#00D9FF' : '#7C3AED',
    })
    spawnBurst(bx, by, '#00D9FF', 16)
    playTone(540, 1080, 0.22, 'sine', 0.035)
    setPingCount((c) => c + 1)
  }, [playTone, spawnBurst])

  const resetSandbox = useCallback(() => {
    nodesRef.current = createInitialNodes()
    ripplesRef.current = []
    particlesRef.current = []
    setNodeCount(nodesRef.current.length)
    setPingCount(0)
    playTone(420, 260, 0.14, 'triangle', 0.03)
  }, [playTone])

  const startGame = useCallback(() => {
    roguesRef.current = []
    lasersRef.current = []
    ripplesRef.current = []
    particlesRef.current = []
    spawnTimerRef.current = 0.25
    scoreRef.current = 0
    streakRef.current = 0
    livesRef.current = 3
    gameOverRef.current = false
    setScore(0)
    setStreak(0)
    setLives(3)
    setGameOver(false)
    setMode('game')
    playTone(320, 640, 0.18, 'triangle', 0.04)
  }, [playTone])

  const handleCanvasInteract = useCallback(
    (clientX: number, clientY: number, isDrag = false) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const rect = canvas.getBoundingClientRect()
      const x = clientX - rect.left
      const y = clientY - rect.top
      const { w, h } = sizeRef.current
      const nx = Math.max(0.02, Math.min(0.98, x / w))
      const ny = Math.max(0.05, Math.min(0.78, y / h))
      const isDark = themeRef.current === 'dark'

      if (modeRef.current === 'game') {
        if (isDrag || gameOverRef.current) return
        const bx = w * 0.27
        const by = h * 0.69

        // Check if click hit a rogue packet (generous hit radius for snappy fun!)
        let hitIdx = -1
        let bestDist = Infinity
        roguesRef.current.forEach((rp, i) => {
          const d = Math.hypot(rp.x - x, rp.y - y)
          if (d <= rp.r + 22 && d < bestDist) {
            bestDist = d
            hitIdx = i
          }
        })

        if (hitIdx >= 0) {
          const target = roguesRef.current[hitIdx]
          roguesRef.current.splice(hitIdx, 1)
          lasersRef.current.push({
            x1: bx,
            y1: by,
            x2: target.x,
            y2: target.y,
            life: 0.22,
            color: '#00D9FF',
          })
          ripplesRef.current.push({
            x: target.x,
            y: target.y,
            r: 4,
            maxR: 62,
            color: '#00D9FF',
          })
          spawnBurst(target.x, target.y, target.hue === 'rose' ? '#FB7185' : '#FBBF24', 16)
          spawnBurst(target.x, target.y, '#00D9FF', 10)

          streakRef.current += 1
          const bonus = target.hue === 'rose' ? 20 : 10
          const gain = bonus + Math.min(streakRef.current - 1, 5) * 2
          scoreRef.current += gain
          setScore(scoreRef.current)
          setStreak(streakRef.current)
          if (scoreRef.current > bestRef.current) {
            bestRef.current = scoreRef.current
            setBestScore(scoreRef.current)
            try {
              window.localStorage.setItem('akshit-hero-best', String(scoreRef.current))
            } catch {
              // ignore storage errors
            }
          }
          playTone(620 + Math.min(streakRef.current * 45, 360), 1240, 0.12, 'triangle', 0.04)
        } else {
          // Missed shot ripple
          lasersRef.current.push({
            x1: bx,
            y1: by,
            x2: x,
            y2: y,
            life: 0.14,
            color: 'rgba(155,92,255,0.55)',
          })
          ripplesRef.current.push({ x, y, r: 2, maxR: 28, color: '#9B5CFF' })
          playTone(210, 140, 0.08, 'sine', 0.02)
        }
        return
      }

      // Sandbox Mode: spawn interactive constellation node + ripple + sparks
      if (isDrag) {
        const now = performance.now()
        if (now - lastDragDropRef.current < 85) return
        lastDragDropRef.current = now
      }

      const nodes = nodesRef.current
      if (nodes.length >= MAX_NODES) {
        const removable = nodes.findIndex((n) => n.custom)
        nodes.splice(removable >= 0 ? removable : 0, 1)
      }
      nodes.push({
        x: nx,
        y: ny,
        vx: (Math.random() - 0.5) * 0.00018,
        vy: (Math.random() - 0.5) * 0.00014,
        r: isDrag ? 1.6 : 2.5,
        phase: Math.random() * Math.PI * 2,
        custom: true,
      })
      setNodeCount(nodes.length)
      setPingCount((c) => c + 1)

      const color = nodes.length % 2 === 0 ? (isDark ? '#00D9FF' : '#0891B2') : isDark ? '#9B5CFF' : '#7C3AED'
      ripplesRef.current.push({
        x,
        y,
        r: 3,
        maxR: isDrag ? 36 : 86,
        color,
      })
      spawnBurst(x, y, color, isDrag ? 5 : 14)

      // Check if clicking the moon / sun orb for a fun big pulse
      const orbX = w * (0.68 + (pointerRef.current.x - 0.5) * 0.08)
      const orbY = h * (0.34 + (pointerRef.current.y - 0.5) * 0.08)
      if (!isDrag && Math.hypot(x - orbX, y - orbY) < 30) {
        ripplesRef.current.push({ x: orbX, y: orbY, r: 10, maxR: 220, color: '#9B5CFF' })
        spawnBurst(orbX, orbY, '#00D9FF', 22)
        playTone(440, 880, 0.25, 'sine', 0.04)
      } else if (!isDrag) {
        playTone(480 + (1 - ny) * 320, 720 + (1 - ny) * 300, 0.09, 'sine', 0.028)
      }
    },
    [playTone, spawnBurst],
  )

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
      sizeRef.current = { w, h }
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    let last = performance.now()
    const start = last

    const render = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      const t = (now - start) / 1000
      const isDark = themeRef.current === 'dark'
      const isGame = modeRef.current === 'game'
      const px = pointerRef.current.x
      const py = pointerRef.current.y
      const mx = px * w
      const my = py * h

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

      // Ambient orb glow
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

      // Blueprint grid
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.035)' : 'rgba(15,18,25,0.045)'
      ctx.lineWidth = 1
      for (let x = 0; x < w; x += 34) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = 0; y < h; y += 34) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }

      // Celestial disc
      ctx.beginPath()
      ctx.arc(orbX, orbY, isDark ? 16 : 22, 0, Math.PI * 2)
      ctx.fillStyle = isDark ? 'rgba(220, 240, 255, 0.88)' : 'rgba(124, 58, 237, 0.16)'
      ctx.fill()
      if (!isDark) {
        ctx.strokeStyle = 'rgba(124, 58, 237, 0.35)'
        ctx.lineWidth = 1.2
        ctx.stroke()
      }

      // Update & draw drifting interactive constellation nodes
      const nodes = nodesRef.current
      const screenNodes = nodes.map((n) => {
        n.x += n.vx * (dt * 60)
        n.y += n.vy * (dt * 60)
        if (n.x < 0.02 || n.x > 0.98) n.vx *= -1
        if (n.y < 0.04 || n.y > 0.72) n.vy *= -1
        return {
          sx: n.x * w + Math.sin(t * 0.4 + n.phase) * 3.5 + (px - 0.5) * 10,
          sy: n.y * h + Math.cos(t * 0.35 + n.phase) * 2.5 + (py - 0.5) * 6,
          n,
        }
      })

      ctx.lineWidth = 0.8
      for (let i = 0; i < screenNodes.length; i++) {
        const a = screenNodes[i]
        for (let j = i + 1; j < screenNodes.length; j++) {
          const b = screenNodes[j]
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy)
          if (dist < 105) {
            const alpha = (1 - dist / 105) * (isDark ? 0.28 : 0.18)
            ctx.strokeStyle = isDark ? `rgba(0, 217, 255, ${alpha})` : `rgba(124, 58, 237, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(a.sx, a.sy)
            ctx.lineTo(b.sx, b.sy)
            ctx.stroke()
          }
        }

        // Magnetic cursor tether lines in Sandbox mode
        if (!isGame && pointerRef.current.active) {
          const md = Math.hypot(a.sx - mx, a.sy - my)
          if (md < 120) {
            const alpha = (1 - md / 120) * (isDark ? 0.55 : 0.4)
            ctx.strokeStyle = isDark ? `rgba(155, 92, 255, ${alpha})` : `rgba(124, 58, 237, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(a.sx, a.sy)
            ctx.lineTo(mx, my)
            ctx.stroke()
          }
        }

        const pulse = 0.55 + Math.sin(t * 2.2 + a.n.phase) * 0.4
        ctx.beginPath()
        ctx.arc(a.sx, a.sy, a.n.r, 0, Math.PI * 2)
        ctx.fillStyle = a.n.custom
          ? isDark
            ? '#00D9FF'
            : '#7C3AED'
          : i % 3 === 0
            ? isDark
              ? `rgba(155, 92, 255, ${0.45 + pulse * 0.5})`
              : `rgba(124, 58, 237, ${0.35 + pulse * 0.4})`
            : isDark
              ? `rgba(0, 217, 255, ${0.35 + pulse * 0.55})`
              : `rgba(8, 145, 178, ${0.3 + pulse * 0.4})`
        ctx.fill()
      }

      // Ridges
      const drawRidge = (points: number[], fill: string, stroke: string, parallax: number) => {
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

      // Beacon tower
      const beaconX = w * 0.27 + (isGame ? 0 : (px - 0.5) * -18)
      const beaconY = h * 0.69
      for (let k = 0; k < 3; k++) {
        const progress = (t * 0.42 + k * 0.33) % 1
        ctx.beginPath()
        ctx.arc(beaconX, beaconY, 6 + progress * 82, 0, Math.PI * 2)
        ctx.strokeStyle = isDark
          ? `rgba(0, 217, 255, ${(1 - progress) * 0.34})`
          : `rgba(8, 145, 178, ${(1 - progress) * 0.28})`
        ctx.lineWidth = 1.2
        ctx.stroke()
      }
      ctx.beginPath()
      ctx.moveTo(beaconX, beaconY)
      ctx.lineTo(beaconX, beaconY + 28)
      ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.45)' : 'rgba(15,18,25,0.35)'
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(beaconX, beaconY, 3.6, 0, Math.PI * 2)
      ctx.fillStyle = isDark ? '#00D9FF' : '#0891B2'
      ctx.fill()

      // Relay arc in Sandbox mode
      if (!isGame) {
        const ctrlX = (beaconX + orbX) / 2
        const ctrlY = Math.min(beaconY, orbY) - 48
        ctx.beginPath()
        ctx.setLineDash([4, 5])
        ctx.moveTo(beaconX, beaconY)
        ctx.quadraticCurveTo(ctrlX, ctrlY, orbX, orbY)
        ctx.strokeStyle = isDark ? 'rgba(155, 92, 255, 0.38)' : 'rgba(124, 58, 237, 0.28)'
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.setLineDash([])
        const u = (t * 0.25) % 1
        const qx = (1 - u) * (1 - u) * beaconX + 2 * (1 - u) * u * ctrlX + u * u * orbX
        const qy = (1 - u) * (1 - u) * beaconY + 2 * (1 - u) * u * ctrlY + u * u * orbY
        ctx.beginPath()
        ctx.arc(qx, qy, 2.8, 0, Math.PI * 2)
        ctx.fillStyle = isDark ? '#00D9FF' : '#7C3AED'
        ctx.fill()
      }

      // GAME MODE: Spawn & update rogue packets racing toward beacon
      if (isGame && !gameOverRef.current) {
        spawnTimerRef.current -= dt
        if (spawnTimerRef.current <= 0) {
          const speedScale = 1 + Math.min(scoreRef.current / 120, 1.4)
          const interval = Math.max(0.58, 1.55 - scoreRef.current * 0.008)
          spawnTimerRef.current = interval

          const fromRight = Math.random() > 0.2
          const sx = fromRight ? w + 12 : Math.random() * w
          const sy = fromRight ? 26 + Math.random() * (h * 0.52) : -10
          const dx = beaconX - sx
          const dy = beaconY - sy
          const dist = Math.hypot(dx, dy) || 1
          const speed = (68 + Math.random() * 44) * speedScale
          const isFast = Math.random() > 0.72
          roguesRef.current.push({
            id: rogueIdRef.current++,
            x: sx,
            y: sy,
            vx: (dx / dist) * speed * (isFast ? 1.25 : 1),
            vy: (dy / dist) * speed * (isFast ? 1.25 : 1),
            r: isFast ? 9 : 11,
            color: isFast ? '#FB7185' : '#FBBF24',
            hue: isFast ? 'rose' : 'amber',
          })
        }

        for (let i = roguesRef.current.length - 1; i >= 0; i--) {
          const rp = roguesRef.current[i]
          rp.x += rp.vx * dt
          rp.y += rp.vy * dt

          // Danger trail
          ctx.beginPath()
          ctx.moveTo(rp.x, rp.y)
          ctx.lineTo(rp.x - rp.vx * 0.2, rp.y - rp.vy * 0.2)
          ctx.strokeStyle = rp.hue === 'rose' ? 'rgba(251,113,133,0.45)' : 'rgba(251,191,36,0.45)'
          ctx.lineWidth = 2
          ctx.stroke()

          // Outer target ring
          ctx.beginPath()
          ctx.arc(rp.x, rp.y, rp.r + 4 + Math.sin(t * 10 + rp.id) * 2, 0, Math.PI * 2)
          ctx.strokeStyle = rp.hue === 'rose' ? 'rgba(251,113,133,0.6)' : 'rgba(251,191,36,0.6)'
          ctx.lineWidth = 1.2
          ctx.stroke()

          // Core packet
          ctx.beginPath()
          ctx.arc(rp.x, rp.y, rp.r - 2, 0, Math.PI * 2)
          ctx.fillStyle = rp.color
          ctx.fill()

          // Hit beacon tower?
          if (Math.hypot(rp.x - beaconX, rp.y - beaconY) < 16) {
            roguesRef.current.splice(i, 1)
            livesRef.current -= 1
            streakRef.current = 0
            setLives(livesRef.current)
            setStreak(0)
            spawnBurst(beaconX, beaconY, '#FB7185', 18)
            ripplesRef.current.push({ x: beaconX, y: beaconY, r: 6, maxR: 110, color: '#FB7185' })
            playTone(180, 75, 0.25, 'sawtooth', 0.045)
            if (livesRef.current <= 0) {
              gameOverRef.current = true
              setGameOver(true)
            }
          }
        }
      }

      // Laser beams
      for (let i = lasersRef.current.length - 1; i >= 0; i--) {
        const b = lasersRef.current[i]
        b.life -= dt
        if (b.life <= 0) {
          lasersRef.current.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.globalAlpha = Math.max(0, b.life / 0.22)
        ctx.beginPath()
        ctx.moveTo(b.x1, b.y1)
        ctx.lineTo(b.x2, b.y2)
        ctx.strokeStyle = b.color
        ctx.lineWidth = 2.4
        ctx.stroke()
        ctx.restore()
      }

      // Interactive ripples
      for (let i = ripplesRef.current.length - 1; i >= 0; i--) {
        const rp = ripplesRef.current[i]
        rp.r += 160 * dt
        if (rp.r >= rp.maxR) {
          ripplesRef.current.splice(i, 1)
          continue
        }
        const alpha = 1 - rp.r / rp.maxR
        ctx.save()
        ctx.globalAlpha = alpha * 0.65
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2)
        ctx.strokeStyle = rp.color
        ctx.lineWidth = 1.6
        ctx.stroke()
        ctx.restore()
      }

      // Sparks / particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i]
        p.life += dt
        if (p.life >= p.maxLife) {
          particlesRef.current.splice(i, 1)
          continue
        }
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.vx *= 0.96
        p.vy *= 0.96
        ctx.save()
        ctx.globalAlpha = 1 - p.life / p.maxLife
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
        ctx.restore()
      }

      animId = requestAnimationFrame(render)
    }

    animId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [playTone, spawnBurst])

  const badgeBg = theme === 'dark' ? 'rgba(11,13,18,0.72)' : 'rgba(255,255,255,0.82)'

  return (
    <div
      className={`group relative h-[240px] w-full overflow-hidden rounded-2xl border shadow-2xl sm:h-[300px] lg:h-[360px] ${
        mode === 'game' ? 'cursor-crosshair' : 'cursor-pointer'
      }`}
      style={{ borderColor: mode === 'game' ? 'var(--cyan)' : 'var(--border-strong)' }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        pointerRef.current.x = (e.clientX - rect.left) / rect.width
        pointerRef.current.y = (e.clientY - rect.top) / rect.height
        pointerRef.current.active = true
        if (pointerRef.current.down && mode === 'sandbox') {
          handleCanvasInteract(e.clientX, e.clientY, true)
        }
      }}
      onMouseEnter={() => {
        pointerRef.current.active = true
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false
        pointerRef.current.down = false
      }}
      onMouseDown={(e) => {
        if ((e.target as HTMLElement).closest('button')) return
        pointerRef.current.down = true
        handleCanvasInteract(e.clientX, e.clientY, false)
      }}
      onMouseUp={() => {
        pointerRef.current.down = false
      }}
      onTouchStart={(e) => {
        if ((e.target as HTMLElement).closest('button')) return
        const touch = e.touches[0]
        if (touch) handleCanvasInteract(touch.clientX, touch.clientY, false)
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full touch-none" />

      {/* Subtle corner scanline */}
      <div
        className="terminal-scanline pointer-events-none absolute inset-x-0 top-0 h-12 opacity-15"
        style={{
          background:
            theme === 'dark'
              ? 'linear-gradient(180deg, transparent, rgba(0,217,255,0.22), transparent)'
              : 'linear-gradient(180deg, transparent, rgba(124,58,237,0.14), transparent)',
        }}
      />

      {/* Top Interactive HUD Bar */}
      <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={triggerBeaconPulse}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-code text-[10px] backdrop-blur-md transition-colors hover:border-[var(--cyan)]"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: badgeBg,
            color: 'var(--ink)',
          }}
          title="Click to emit a radar pulse from the Bhimtal relay"
        >
          <Radio className="h-3 w-3" style={{ color: 'var(--cyan)' }} />
          29.344° N, 79.564° E · Bhimtal
        </button>

        <div className="pointer-events-auto flex items-center gap-1.5">
          {mode === 'sandbox' ? (
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-code text-[10px] font-medium backdrop-blur-md transition-all hover:scale-105 hover:border-[var(--cyan)]"
              style={{
                borderColor: 'var(--accent)',
                backgroundColor: badgeBg,
                color: 'var(--cyan)',
              }}
              title="Play Packet Intercept mini-game!"
            >
              <Crosshair className="h-3 w-3" />
              Play: Intercept
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode('sandbox')
                setGameOver(false)
              }}
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-code text-[10px] font-medium backdrop-blur-md transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: badgeBg,
                color: 'var(--ink)',
              }}
            >
              <Sparkles className="h-3 w-3" style={{ color: 'var(--accent)' }} />
              Sandbox
            </button>
          )}

          {mode === 'sandbox' && pingCount > 0 && (
            <button
              type="button"
              onClick={resetSandbox}
              className="flex h-6 w-6 items-center justify-center rounded-full border backdrop-blur-md transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: badgeBg, color: 'var(--ink-secondary)' }}
              title="Reset nodes"
              aria-label="Reset constellation nodes"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="flex h-6 w-6 items-center justify-center rounded-full border backdrop-blur-md transition-colors hover:border-[var(--cyan)]"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: badgeBg,
              color: soundOn ? 'var(--cyan)' : 'var(--ink-muted)',
            }}
            title={soundOn ? 'Mute synth effects' : 'Enable synth effects'}
            aria-label={soundOn ? 'Mute sound' : 'Unmute sound'}
          >
            {soundOn ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
          </button>
        </div>
      </div>

      {/* Game Over Overlay */}
      {mode === 'game' && gameOver && (
        <div className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/55 backdrop-blur-[2px]">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-rose-400">
            Beacon Breached
          </p>
          <p className="font-serif-display text-3xl text-white">
            Score: {score} <span className="font-mono-code text-xs text-cyan-300">(best {bestScore})</span>
          </p>
          <div className="mt-1 flex items-center gap-2">
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono-code text-[11px] font-semibold text-white transition-transform hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #9B5CFF, #00D9FF)' }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Play again
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('sandbox')
                setGameOver(false)
              }}
              className="rounded-full border border-white/25 bg-black/40 px-3.5 py-1.5 font-mono-code text-[11px] text-slate-200 hover:border-white/50"
            >
              Back to sandbox
            </button>
          </div>
        </div>
      )}

      {/* Bottom Interactive Telemetry Bar */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-4 pb-2.5 pt-8"
        style={{
          background:
            theme === 'dark'
              ? 'linear-gradient(180deg, transparent, rgba(11,13,18,0.78))'
              : 'linear-gradient(180deg, transparent, rgba(246,247,251,0.8))',
        }}
      >
        <span className="font-mono-code text-[10px] tracking-wide" style={{ color: 'var(--ink-secondary)' }}>
          {mode === 'game'
            ? 'click rogue amber/rose packets before they hit the relay'
            : pingCount === 0
              ? 'click or drag sky to drop nodes · click Play: Intercept'
              : 'AI × offensive security × systems'}
        </span>

        {mode === 'game' ? (
          <div className="flex items-center gap-2.5 font-mono-code text-[10.5px]">
            <span style={{ color: 'var(--cyan)' }}>score: {score}</span>
            {streak >= 2 && <span className="text-purple-300">×{streak}</span>}
            <span className="inline-flex items-center gap-0.5">
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i}
                  className="h-3 w-3"
                  fill={i < lives ? '#FB7185' : 'transparent'}
                  color={i < lives ? '#FB7185' : 'rgba(148,163,184,0.4)'}
                />
              ))}
            </span>
          </div>
        ) : (
          <span className="font-mono-code text-[10px]" style={{ color: 'var(--cyan)' }}>
            [nodes: {nodeCount} · pings: {pingCount}]
          </span>
        )}
      </div>
    </div>
  )
}
