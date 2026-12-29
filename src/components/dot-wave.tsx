import { useEffect, useRef } from 'react'

import { cn } from '@/lib/utils'

const TAU = Math.PI * 2

/**
 * Brightness bands per theme, drawn from dim to bright: a dot belongs to the
 * first band whose minimum is above its normalised field value (values above
 * 0.56 light up in the mid tone, above 0.76 in the bright crest tone).
 *
 * - `dark`: light dots on the near-black hero (dim/mid cool grey, white crests).
 * - `light`: dark dots on the near-white hero (dim/mid graphite grey, near-black crests).
 */
const TONES: Record<'dark' | 'light', readonly { min: number; fill: string }[]> = {
  dark: [
    { min: 0, fill: 'rgba(226, 232, 240, 0.34)' },
    { min: 0.56, fill: 'rgba(226, 232, 240, 0.64)' },
    { min: 0.76, fill: 'rgba(255, 255, 255, 0.96)' },
  ],
  light: [
    { min: 0, fill: 'rgba(24, 24, 27, 0.3)' },
    { min: 0.56, fill: 'rgba(24, 24, 27, 0.58)' },
    { min: 0.76, fill: 'rgba(9, 9, 11, 0.92)' },
  ],
}

/** Radius steps between an empty cell and the largest dot. */
const LEVELS = 16

/** Design space of the wave field: same composition at every viewport size. */
const DESIGN_W = 1400
const DESIGN_H = 820

function clamp(value: number, min: number, max: number) {
  return value < min ? min : value > max ? max : value
}

export type DotWaveProps = {
  /** Extra classes for the absolutely positioned wrapper. */
  className?: string
  /** Animation speed multiplier (1 = calm drift, 2 = twice as fast, 0.5 = slower). */
  speed?: number
  /** Frame cap; the waves are slow, 30 fps keeps the CPU/GPU cost low. */
  fps?: number
  /** Freeze the waves on their current frame (the animation resumes in place). */
  paused?: boolean
  /** Dot grid density (1 ≈ 60 dots per viewport height; 1.4 = 40 % more, 0.7 = fewer). */
  density?: number
  /** Dot radius multiplier (1 = dots up to 24 % of the grid pitch). */
  dotSize?: number
  /** Strength of the fine grain ("bruit") term: 0 = smooth swell, 1 = default, 2 = busier. */
  noise?: number
  /** Field contrast around the midpoint (1 = default, 1.3 = sharper crests, 0.7 = softer). */
  contrast?: number
  /** Strength of the halo that follows the pointer — mouse hover or finger drag (0 disables it, 1 = default). */
  pointerStrength?: number
  /** Colour palette matching the page theme: light dots on dark (default) or dark dots on light. */
  theme?: 'dark' | 'light'
}

/**
 * Animated dot-wave background, in the spirit of asciiwave.com but made of
 * dots instead of characters: a moving interference field (swell, cross chop,
 * a radial ripple and a fine grain) drives the radius and brightness of a
 * regular grid of dots — a halftone-like field where the crests are large and
 * bright and the troughs fade away.
 *
 * Dots are batched per tone and radius step (one path per group), so the
 * animation stays cheap. Purely decorative (`aria-hidden`); absolutely fills
 * its positioned parent. The animation pauses off-screen or in a hidden tab;
 * pass `paused` to freeze it (the hero offers a Pause / Animer toggle).
 */
export function DotWave({
  className,
  speed = 1,
  fps = 30,
  paused = false,
  density = 1,
  dotSize = 1,
  noise = 1,
  contrast = 1,
  pointerStrength = 1,
  theme = 'dark',
}: DotWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // Shared across effect runs so a theme switch keeps the wave's phase.
  const clockRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const host = canvas.parentElement ?? canvas
    const tones = TONES[theme]

    const frameMs = 1000 / Math.max(1, fps)

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let radiusMax = 3
    /** Glyph-grid positions in CSS pixels. */
    let px = new Float32Array(0)
    let py = new Float32Array(0)
    /** The same positions mapped to the field design space. */
    let xs = new Float32Array(0)
    let ys = new Float32Array(0)
    /** Dot indices grouped by tone and radius step. */
    let buckets: number[][] = []

    let raf = 0
    let running = false
    let inView = true
    let lastNow = 0
    let lastTick = -Infinity
    let clock = clockRef.current

    // Soft, greyscale halo around the pointer (mouse hover, pen, finger
    // press). Radius is in field design units (1400 x 820); the lift is capped
    // just under the white tone so the halo stays a quiet grey, never a white
    // glare.
    const HALO_SIGMA = 130
    const HALO_GAIN = 0.9
    const HALO_MAX_U = 0.72 // < tones[2].min (0.76): keeps the halo in the grey mid tone
    let targetX = 0
    let targetY = 0
    let glowX = 0
    let glowY = 0
    let targetGlow = 0
    let glow = 0

    const draw = (time: number) => {
      if (!cols || !rows) return
      const t = time * speed
      for (const bucket of buckets) bucket.length = 0

      // Halo in design-space coordinates; the exp() is only evaluated near it.
      const haloOn = glow > 0.005 && pointerStrength > 0
      const haloX = glowX * (DESIGN_W / width)
      const haloY = glowY * (DESIGN_H / height)
      const haloAmp = HALO_GAIN * pointerStrength * glow
      const haloK = 1 / (2 * HALO_SIGMA * HALO_SIGMA)
      const haloCut = 9 * HALO_SIGMA * HALO_SIGMA

      for (let r = 0; r < rows; r++) {
        const ny = ys[r]
        // Two slow modulations shared by the whole row.
        const rowModA = 1.55 * Math.sin(ny * 0.0115 + t * 0.32)
        const rowChop = ny * 0.027 - t * 0.55 + 1.2 * Math.sin(ny * 0.0042 + t * 0.18)
        const dy = ny - 300
        const rowOffset = r * cols

        for (let c = 0; c < cols; c++) {
          const nx = xs[c]
          // 1. Long swell rolling across, its front meandering slowly.
          const swell = Math.sin(nx * 0.0095 + t * 0.8 + rowModA + 0.9 * Math.sin(nx * 0.0016 - t * 0.1))
          // 2. Cross chop drifting the other way.
          const chop = Math.sin(rowChop + nx * 0.0045 + 1.1 * Math.sin(nx * 0.0065 - t * 0.22))
          // 3. Ripple radiating from the open side of the hero.
          const ripple = Math.sin(Math.hypot(nx - 1010, dy * 1.15) * 0.021 - t * 1.15)
          // 4. Fine grain ("bruit") breaking the regular crests into dot texture.
          const grain = noise * Math.sin((nx * 0.72 + ny) * 0.024 + t * 0.95)

          // Weighted sum of the four waves; `contrast` spreads (or flattens)
          // the field around its 0.5 midpoint before mapping it to the ramp.
          const field = 0.29 * swell + 0.21 * chop + 0.17 * ripple + 0.07 * grain
          let u = clamp((0.5 + field * contrast - 0.22) / 0.56, 0, 1)
          // Soft, grey halo around the pointer: nearby dots grow a little and
          // lighten toward grey, capped below the white crest tone.
          if (haloOn) {
            const hdx = nx - haloX
            const hdy = ny - haloY
            const d2 = hdx * hdx + hdy * hdy
            if (d2 < haloCut) {
              const capped = Math.min(u + haloAmp * Math.exp(-d2 * haloK), HALO_MAX_U)
              // Never darken a dot that is already brighter (white crests).
              if (capped > u) u = capped
            }
          }
          const level = Math.round(Math.pow(u, 1.45) * (LEVELS - 1))
          if (level === 0) continue

          const tone = u >= tones[2].min ? 2 : u >= tones[1].min ? 1 : 0
          buckets[tone * LEVELS + level].push(rowOffset + c)
        }
      }

      ctx.clearRect(0, 0, width, height)
      for (let tone = 0; tone < tones.length; tone++) {
        ctx.fillStyle = tones[tone].fill
        const base = tone * LEVELS
        for (let level = 1; level < LEVELS; level++) {
          const dots = buckets[base + level]
          if (dots.length === 0) continue
          const radius = (radiusMax * level) / (LEVELS - 1)
          ctx.beginPath()
          for (let i = 0; i < dots.length; i++) {
            const index = dots[i]
            const x = px[index % cols]
            const y = py[(index / cols) | 0]
            ctx.moveTo(x + radius, y)
            ctx.arc(x, y, radius, 0, TAU)
          }
          ctx.fill()
        }
      }
    }

    const resize = () => {
      const box = host.getBoundingClientRect()
      const w = Math.round(box.width)
      const h = Math.round(box.height)
      if (w < 1 || h < 1) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = w
      height = h
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Regular grid, centred so the outer margin is the same on both sides.
      const pitch = clamp(h / (62 * Math.max(0.2, density)), 6, 28)
      cols = Math.ceil(w / pitch)
      rows = Math.ceil(h / pitch)
      radiusMax = pitch * 0.24 * Math.max(0.1, dotSize)
      const offX = (w - (cols - 1) * pitch) / 2
      const offY = (h - (rows - 1) * pitch) / 2

      const kx = DESIGN_W / w
      const ky = DESIGN_H / h
      px = new Float32Array(cols)
      xs = new Float32Array(cols)
      for (let c = 0; c < cols; c++) {
        px[c] = offX + c * pitch
        xs[c] = px[c] * kx
      }
      py = new Float32Array(rows)
      ys = new Float32Array(rows)
      for (let r = 0; r < rows; r++) {
        py[r] = offY + r * pitch
        ys[r] = py[r] * ky
      }
      buckets = Array.from({ length: tones.length * LEVELS }, () => [])

      draw(clock)
    }

    const tick = (now: number) => {
      if (!running) return
      raf = requestAnimationFrame(tick)
      if (now - lastTick < frameMs) return
      // Advance by elapsed time only: pausing freezes the wave in place.
      const delta = Math.min(0.1, (now - lastNow) / 1000)
      lastNow = now
      lastTick = now
      clock += delta
      clockRef.current = clock
      // Ease the cursor halo towards its target.
      const ease = 1 - Math.exp(-delta * 14)
      glow += (targetGlow - glow) * ease
      glowX += (targetX - glowX) * ease
      glowY += (targetY - glowY) * ease
      draw(clock)
    }

    const shouldRun = () => !paused && inView && !document.hidden

    const sync = () => {
      if (shouldRun()) {
        if (!running) {
          running = true
          lastNow = performance.now()
          lastTick = -Infinity
          raf = requestAnimationFrame(tick)
        }
      } else if (running) {
        running = false
        cancelAnimationFrame(raf)
      }
    }

    const onVisibility = () => sync()

    // Pointer interaction, whatever the pointer type: mouse hover, pen, or a
    // finger touching / dragging over the hero. It fades out when the pointer
    // leaves the page or window, and when a finger or pen is lifted. Listeners
    // are passive: page scrolling keeps working normally on touch screens.
    const followPointer = (event: PointerEvent) => {
      const box = host.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      const inside = x >= -40 && y >= -40 && x <= box.width + 40 && y <= box.height + 40
      targetGlow = inside ? 1 : 0
      if (inside) {
        targetX = x
        targetY = y
        if (glow < 0.01) {
          // First activation: start right under the pointer instead of sliding in.
          glowX = x
          glowY = y
        }
      }
    }
    const releasePointer = (event: PointerEvent) => {
      // A mouse keeps hovering after its click; a finger or pen does not.
      if (event.pointerType !== 'mouse') targetGlow = 0
    }
    const onPointerGone = () => {
      targetGlow = 0
    }

    resize()

    const resizeObserver = new ResizeObserver(() => resize())
    resizeObserver.observe(host)

    const intersectionObserver = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1]
      inView = entry ? entry.isIntersecting : true
      sync()
    })
    intersectionObserver.observe(host)

    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pointermove', followPointer, { passive: true })
    window.addEventListener('pointerdown', followPointer, { passive: true })
    window.addEventListener('pointerup', releasePointer, { passive: true })
    window.addEventListener('pointercancel', onPointerGone, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerGone)
    window.addEventListener('blur', onPointerGone)
    sync()

    return () => {
      running = false
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', followPointer)
      window.removeEventListener('pointerdown', followPointer)
      window.removeEventListener('pointerup', releasePointer)
      window.removeEventListener('pointercancel', onPointerGone)
      document.documentElement.removeEventListener('pointerleave', onPointerGone)
      window.removeEventListener('blur', onPointerGone)
    }
  }, [contrast, density, dotSize, fps, noise, paused, pointerStrength, speed, theme])

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  )
}
