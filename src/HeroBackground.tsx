import { useEffect, useRef, useState } from 'react'
import posterImage from './assets/tv-technician.png'

// Looping video lives in /public/hero-bg.mp4 — replace that file with any
// MP4 (a 1080p, 8–15s loop under ~3 MB works best) to change the background.
const VIDEO_SRC = `${import.meta.env.BASE_URL}hero-bg.mp4`

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let w = 0
    let h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const dots = Array.from({ length: 36 }, () => ({
      x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2, s: 0.02 + Math.random() * 0.05,
    }))

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const waves = [
      { color: '255,92,62', amp: 26, freq: 0.006, speed: 1.1, y: 0.74, alpha: 0.55 },
      { color: '213,237,110', amp: 18, freq: 0.009, speed: -0.8, y: 0.78, alpha: 0.4 },
      { color: '255,255,255', amp: 10, freq: 0.014, speed: 1.6, y: 0.82, alpha: 0.18 },
    ]

    const draw = (ms: number) => {
      const t = ms / 1000
      ctx.clearRect(0, 0, w, h)

      // drifting signal particles
      for (const d of dots) {
        d.y -= d.s / 60
        if (d.y < -0.02) { d.y = 1.02; d.x = Math.random() }
        ctx.beginPath()
        ctx.fillStyle = `rgba(213,237,110,${0.25 + 0.25 * Math.sin(t * 2 + d.x * 9)})`
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // live signal waveforms
      for (const wave of waves) {
        ctx.beginPath()
        ctx.lineWidth = 1.6
        ctx.strokeStyle = `rgba(${wave.color},${wave.alpha})`
        ctx.shadowColor = `rgba(${wave.color},.7)`
        ctx.shadowBlur = 10
        for (let x = 0; x <= w; x += 6) {
          const pulse = Math.exp(-Math.pow((x - ((t * 220) % (w + 400)) + 200) / 140, 2)) * 34
          const y = h * wave.y + Math.sin(x * wave.freq + t * wave.speed) * wave.amp + Math.sin(x * wave.freq * 2.7 - t) * (wave.amp * 0.35) - pulse * Math.sign(wave.speed)
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
      ctx.shadowBlur = 0
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <video
        className={`absolute inset-0 h-full w-full object-cover object-[62%_center] transition-opacity duration-1000 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
        src={VIDEO_SRC}
        poster={posterImage}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={() => setVideoReady(true)}
        onError={() => setVideoReady(false)}
      />
      <div className="scanlines absolute inset-0 opacity-60" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
