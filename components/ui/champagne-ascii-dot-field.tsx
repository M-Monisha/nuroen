'use client'

import { useEffect, useRef } from 'react'

export interface GradientStop {
  id: string
  name: string
  hex: string
  pos: number
}

export interface PfxToggle {
  enabled: boolean
  intensity: number
}

export interface ChampagneDotFieldConfig {
  renderMode: 'dots'
  bgMode: 'blur' | 'solid' | 'none'
  bgBlur: number
  bgOpacity: number
  cellSize: number
  coverage: number
  invert: boolean
  styleBlend: GlobalCompositeOperation
  charSet: string
  customChars: string
  brightness: number
  contrast: number
  edgeEmphasis: number
  density: number
  toneCurve: { x: number; y: number }[]
  tint: string
  tintOpacity: number
  overlayBlend: GlobalCompositeOperation
  saturation: number
  grayscale: number
  blurType: 'off' | 'gaussian' | 'directional' | 'tilt' | 'lens' | 'progressive'
  blurAmount: number
  pfx: {
    vignette: PfxToggle
    scanLines: PfxToggle
    chromatic: PfxToggle
    bloom: PfxToggle
    filmGrain: PfxToggle
    glitch: PfxToggle
    pixelate: PfxToggle
    halftone: PfxToggle
    filmDust: PfxToggle
  }
  animated: boolean
  animStyle: 'wave' | 'pulse' | 'shimmer' | 'ripple' | 'flicker'
  animSpeed: PfxToggle
  animIntensity: PfxToggle
  lights: {
    enabled: boolean
    points: { x: number; y: number; radius: number; intensity: number }[]
  }
  mask: {
    enabled: boolean
    invert: boolean
    dataUrl: string | null
  }
  gradientSource: {
    mode: string
    colors: GradientStop[]
    angle: number
    centerX: number
    centerY: number
    scale: number
    softness: number
    wave: number
    distortion: number
    grain: number
    vignette: number
    count: number
    fade: number
    envelope: string
    spread: number
    soften: number
    animated: boolean
    speed: number
    motionAmount: number
    motionReverse: boolean
    seed: number
    backdrop: string
  }
}

export const DEFAULT_CHAMPAGNE_CONFIG: ChampagneDotFieldConfig = {
  renderMode: 'dots',
  bgMode: 'blur',
  bgBlur: 12,
  bgOpacity: 100,
  cellSize: 16,
  coverage: 100,
  invert: true,
  styleBlend: 'screen',
  charSet: 'standard',
  customChars: '',
  brightness: -40,
  contrast: 40,
  edgeEmphasis: 0,
  density: 0,
  toneCurve: [
    { x: 0, y: 0 },
    { x: 1, y: 1 },
  ],
  tint: '#C9A66B',
  tintOpacity: 0,
  overlayBlend: 'multiply',
  saturation: 100,
  grayscale: 0,
  blurType: 'off',
  blurAmount: 35,
  pfx: {
    vignette: { enabled: false, intensity: 38 },
    scanLines: { enabled: false, intensity: 40 },
    chromatic: { enabled: false, intensity: 15 },
    bloom: { enabled: false, intensity: 25 },
    filmGrain: { enabled: false, intensity: 30 },
    glitch: { enabled: false, intensity: 20 },
    pixelate: { enabled: false, intensity: 15 },
    halftone: { enabled: false, intensity: 20 },
    filmDust: { enabled: false, intensity: 20 },
  },
  animated: true,
  animStyle: 'pulse',
  animSpeed: { enabled: true, intensity: 40 },
  animIntensity: { enabled: true, intensity: 30 },
  lights: { enabled: false, points: [] },
  mask: { enabled: false, invert: false, dataUrl: null },
  gradientSource: {
    mode: 'ios',
    colors: [
      { id: 'c1', name: 'Champagne Gold', hex: '#C9A66B', pos: 0 },
      { id: 'c2', name: 'Soft Champagne', hex: '#E8D8B8', pos: 34 },
      { id: 'c3', name: 'Warm Ivory', hex: '#F7F3EB', pos: 60 },
      { id: 'c4', name: 'Pale Gold', hex: '#F1E3C5', pos: 84 },
      { id: 'c5', name: 'Champagne Gold', hex: '#C9A66B', pos: 100 },
    ],
    angle: 155,
    centerX: 50,
    centerY: 50,
    scale: 68,
    softness: 26,
    wave: 12,
    distortion: 28,
    grain: 10,
    vignette: 0,
    count: 6,
    fade: 40,
    envelope: 'ramp',
    spread: -20,
    soften: 0,
    animated: true,
    speed: 20,
    motionAmount: 30,
    motionReverse: false,
    seed: 1,
    backdrop: '#F7F3EB',
  },
}

// Champagne Gold palette reference
const PALETTE = {
  gold: [201, 166, 107] as const,     // #C9A66B
  soft: [232, 216, 184] as const,     // #E8D8B8
  ivory: [247, 243, 235] as const,    // #F7F3EB
  pale: [241, 227, 197] as const,     // #F1E3C5
  bronze: [155, 120, 73] as const,    // #9B7849
  charcoal: [27, 27, 27] as const,    // #1B1B1B
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const n = parseInt(clean.length === 3 ? clean.replace(/(.)/g, '$1$1') : clean, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function hash2d(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123
  return n - Math.floor(n)
}

function sampleStops(
  t: number,
  stops: { pos: number; rgb: [number, number, number] }[]
): [number, number, number] {
  const c = Math.max(0, Math.min(1, t))
  if (c <= stops[0].pos) return stops[0].rgb
  const last = stops[stops.length - 1]
  if (c >= last.pos) return last.rgb
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i]
    const b = stops[i + 1]
    if (c >= a.pos && c <= b.pos) {
      const f = (c - a.pos) / Math.max(0.0001, b.pos - a.pos)
      const s = f * f * (3 - 2 * f) // smoothstep easing
      return [
        a.rgb[0] + (b.rgb[0] - a.rgb[0]) * s,
        a.rgb[1] + (b.rgb[1] - a.rgb[1]) * s,
        a.rgb[2] + (b.rgb[2] - a.rgb[2]) * s,
      ]
    }
  }
  return last.rgb
}

function evalToneCurve(v: number, curve: { x: number; y: number }[]): number {
  if (curve.length < 2) return v
  if (v <= curve[0].x) return curve[0].y
  const last = curve[curve.length - 1]
  if (v >= last.x) return last.y
  for (let i = 0; i < curve.length - 1; i++) {
    const a = curve[i]
    const b = curve[i + 1]
    if (v >= a.x && v <= b.x) {
      const f = (v - a.x) / Math.max(0.0001, b.x - a.x)
      return a.y + (b.y - a.y) * f
    }
  }
  return v
}

function adjustColor(
  r: number,
  g: number,
  b: number,
  cfg: ChampagneDotFieldConfig
): [number, number, number] {
  // 1. Brightness (-100..100 mapped gently so light ivory stays refined)
  const bShift = cfg.brightness * 0.45
  r += bShift
  g += bShift
  b += bShift

  // 2. Contrast (0..100+, 50-centered mild multiplier)
  const cFactor = 0.72 + cfg.contrast / 100
  r = (r - 128) * cFactor + 128
  g = (g - 128) * cFactor + 128
  b = (b - 128) * cFactor + 128

  // 3. Saturation
  const sat = cfg.saturation / 100
  const lum = 0.299 * r + 0.587 * g + 0.114 * b
  r = lum + (r - lum) * sat
  g = lum + (g - lum) * sat
  b = lum + (b - lum) * sat

  // 4. Grayscale
  if (cfg.grayscale > 0) {
    const gf = cfg.grayscale / 100
    r = r + (lum - r) * gf
    g = g + (lum - g) * gf
    b = b + (lum - b) * gf
  }

  return [
    Math.max(0, Math.min(255, r)),
    Math.max(0, Math.min(255, g)),
    Math.max(0, Math.min(255, b)),
  ]
}

export default function ChampagneAsciiDotField({
  config = DEFAULT_CHAMPAGNE_CONFIG,
}: {
  config?: ChampagneDotFieldConfig
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const srcCanvas = document.createElement('canvas')
    const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true })
    if (!srcCtx) return

    let maskImg: HTMLImageElement | null = null
    if (config.mask.enabled && config.mask.dataUrl) {
      maskImg = new Image()
      maskImg.src = config.mask.dataUrl
    }

    const stops = config.gradientSource.colors.map(c => ({
      pos: c.pos / 100,
      rgb: hexToRgb(c.hex),
    }))
    const backdropRgb = hexToRgb(config.gradientSource.backdrop)
    const tintRgb = hexToRgb(config.tint)

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let srcImgData: ImageData | null = null
    let grainCanvas: HTMLCanvasElement | null = null
    let raf = 0
    let lastTime = performance.now()
    let elapsed = 0
    let isHidden = document.hidden

    // Precompute tiny subtle film grain tile (used only if pfx.filmGrain.enabled or gradient grain)
    const buildGrain = () => {
      const gc = document.createElement('canvas')
      gc.width = 96
      gc.height = 96
      const gctx = gc.getContext('2d')
      if (!gctx) return null
      const img = gctx.createImageData(96, 96)
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 128 + (hash2d(i, i * 0.13, config.gradientSource.seed) - 0.5) * 44
        img.data[i] = v
        img.data[i + 1] = v * 0.98
        img.data[i + 2] = v * 0.92
        img.data[i + 3] = 255
      }
      gctx.putImageData(img, 0, 0)
      return gc
    }
    grainCanvas = buildGrain()

    const resize = () => {
      width = Math.max(1, window.innerWidth)
      height = Math.max(1, window.innerHeight)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const cell = config.cellSize
      cols = Math.ceil(width / cell) + 1
      rows = Math.ceil(height / cell) + 1

      srcCanvas.width = cols
      srcCanvas.height = rows
      srcImgData = srcCtx.createImageData(cols, rows)
    }

    const renderSourceGradient = (t: number) => {
      if (!srcImgData) return
      const gs = config.gradientSource
      const dir = gs.motionReverse ? -1 : 1
      const gt = t * dir * (gs.speed / 100) * 1.4
      const motion = gs.motionAmount / 100
      const angleRad = (gs.angle * Math.PI) / 180
      const cosA = Math.cos(angleRad)
      const sinA = Math.sin(angleRad)
      const scale = Math.max(0.25, gs.scale / 100)
      const waveAmp = gs.wave / 100
      const distAmp = gs.distortion / 100
      const cx = gs.centerX / 100
      const cy = gs.centerY / 100

      // Three gently orbiting iOS-style warm champagne lobes
      const b1x = cx + Math.sin(gt * 0.72 + gs.seed) * 0.24 * motion
      const b1y = cy + Math.cos(gt * 0.58 + gs.seed) * 0.22 * motion
      const b2x = 0.22 + Math.cos(gt * 0.49 + 1.7) * 0.22 * motion
      const b2y = 0.78 + Math.sin(gt * 0.63 + 0.9) * 0.18 * motion
      const b3x = 0.8 + Math.sin(gt * 0.41 + 3.1) * 0.18 * motion
      const b3y = 0.25 + Math.cos(gt * 0.53 + 2.4) * 0.2 * motion

      const data = srcImgData.data
      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(1, rows - 1)
        for (let c = 0; c < cols; c++) {
          const nx = c / Math.max(1, cols - 1)

          // Organic wave & distortion warp
          const warpX =
            Math.sin(ny * 4.2 + gt * 1.1) * waveAmp * 0.18 +
            Math.cos((nx + ny) * 3.1 - gt * 0.7) * distAmp * 0.14
          const warpY =
            Math.cos(nx * 3.8 - gt * 0.9) * waveAmp * 0.18 +
            Math.sin((nx - ny) * 2.9 + gt * 0.8) * distAmp * 0.14

          const px = nx + warpX
          const py = ny + warpY

          // Directional gradient component
          const proj = ((px - cx) * cosA + (py - cy) * sinA) / scale + 0.5

          // Soft iOS radial lobe influence
          const d1 = Math.hypot(px - b1x, py - b1y)
          const d2 = Math.hypot(px - b2x, py - b2y)
          const d3 = Math.hypot(px - b3x, py - b3y)
          const lobe =
            Math.exp(-d1 * d1 * 2.8) * 0.45 +
            Math.exp(-d2 * d2 * 3.2) * 0.35 +
            Math.exp(-d3 * d3 * 3.0) * 0.35

          const gradPos = (proj * 0.68 + lobe * 0.58 + 10) % 1
          const [sr, sg, sb] = sampleStops(gradPos, stops)

          // Blend gently into warm ivory backdrop for refined corporate restraint
          const mix = 0.28 + gs.softness / 260
          const idx = (r * cols + c) * 4
          data[idx] = sr + (backdropRgb[0] - sr) * mix
          data[idx + 1] = sg + (backdropRgb[1] - sg) * mix
          data[idx + 2] = sb + (backdropRgb[2] - sb) * mix
          data[idx + 3] = 255
        }
      }
      srcCtx.putImageData(srcImgData, 0, 0)
    }

    const getAnimFactor = (nx: number, ny: number, t: number): number => {
      if (!config.animated || prefersReduced) return 1
      const spd = config.animSpeed.enabled ? config.animSpeed.intensity / 100 : 0.4
      const amp = config.animIntensity.enabled ? config.animIntensity.intensity / 100 : 0.3
      const at = t * (0.9 + spd * 2.4)

      switch (config.animStyle) {
        case 'pulse':
          return 1 + Math.sin(at * 1.15 + nx * 1.8 + ny * 1.4) * amp * 0.85
        case 'wave':
          return 1 + Math.sin(at * 1.5 + nx * 5.2 + Math.cos(ny * 3.4) * 1.2) * amp * 0.9
        case 'ripple': {
          const d = Math.hypot(nx - 0.5, ny - 0.5)
          return 1 + Math.sin(d * 14 - at * 2.4) * amp * 0.9
        }
        case 'shimmer':
          return 1 + Math.sin(at * 2.1 + nx * 19.3 + ny * 27.1) * amp * 0.75
        case 'flicker':
          return 1 + (hash2d(Math.floor(nx * cols), Math.floor(ny * rows), Math.floor(at * 6)) - 0.5) * amp
        default:
          return 1
      }
    }

    const renderFrame = (dt: number) => {
      if (!width || !height || !srcImgData) return
      if (config.animated && !prefersReduced) elapsed += dt

      // Step 1: Render procedural animated iOS Champagne Gold gradient source
      renderSourceGradient(elapsed)

      // Base warm ivory surface (#F7F3EB) — subtle, crisp light canvas
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      ctx.fillStyle = config.gradientSource.backdrop
      ctx.fillRect(0, 0, width, height)

      // bgMode: 'blur' draws softly diffused champagne/ivory wash behind the dots
      if (config.bgMode === 'blur' && config.bgOpacity > 0) {
        ctx.save()
        ctx.globalAlpha = (config.bgOpacity / 100) * 0.58
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'
        ctx.filter = `blur(${config.bgBlur}px)`
        ctx.drawImage(srcCanvas, -24, -24, width + 48, height + 48)
        ctx.restore()
      } else if (config.bgMode === 'solid' && config.bgOpacity > 0) {
        ctx.save()
        ctx.globalAlpha = config.bgOpacity / 100
        ctx.drawImage(srcCanvas, 0, 0, width, height)
        ctx.restore()
      }

      // Soft ivory veil so overall website keeps its clean black-and-white identity
      ctx.fillStyle = 'rgba(255, 253, 249, 0.56)'
      ctx.fillRect(0, 0, width, height)

      // Step 2 & 3: Grid sampling & Champagne Gold ASCII dot rendering
      const data = srcImgData.data
      const cell = config.cellSize
      const cov = config.coverage / 100
      const edgeAmp = config.edgeEmphasis / 100
      const densBoost = config.density / 100
      const [goldR, goldG, goldB] = PALETTE.gold
      const [bronzeR, bronzeG, bronzeB] = PALETTE.bronze

      ctx.save()
      ctx.globalCompositeOperation = 'source-over'

      for (let r = 0; r < rows; r++) {
        const ny = r / Math.max(1, rows - 1)
        const cy = r * cell + cell * 0.5
        for (let c = 0; c < cols; c++) {
          if (cov < 1 && hash2d(c, r, config.gradientSource.seed + 7) > cov) continue

          const nx = c / Math.max(1, cols - 1)
          const cx = c * cell + cell * 0.5
          const idx = (r * cols + c) * 4

          const [ar, ag, ab] = adjustColor(data[idx], data[idx + 1], data[idx + 2], config)
          let lum = (0.299 * ar + 0.587 * ag + 0.114 * ab) / 255

          // Apply tone curve
          lum = evalToneCurve(lum, config.toneCurve)

          // Optional edge emphasis
          if (edgeAmp > 0 && c > 0 && r > 0 && c < cols - 1 && r < rows - 1) {
            const rightIdx = (r * cols + (c + 1)) * 4
            const downIdx = ((r + 1) * cols + c) * 4
            const lumR =
              (0.299 * data[rightIdx] + 0.587 * data[rightIdx + 1] + 0.114 * data[rightIdx + 2]) / 255
            const lumD =
              (0.299 * data[downIdx] + 0.587 * data[downIdx + 1] + 0.114 * data[downIdx + 2]) / 255
            const edge = Math.min(1, (Math.abs(lum - lumR) + Math.abs(lum - lumD)) * 6)
            lum = Math.min(1, lum + edge * edgeAmp * 0.5)
          }

          // Respect invert (keeps champagne dots richer where warm gold deepens)
          const tone = config.invert ? 1 - lum : lum
          const anim = getAnimFactor(nx, ny, elapsed)

          // Normalize tone to refined subtle dot weight (n8n-inspired even distribution)
          const energy = Math.max(0, Math.min(1, (tone * 1.15 + 0.22 + densBoost * 0.35) * anim))

          // Radius: consistent small crisp dots with gentle breathing variation
          const radius = 1.05 + energy * 1.55

          // Color: blend smoothly between Soft/Primary Champagne Gold (#C9A66B) and Muted Bronze (#9B7849)
          const dotMix = Math.min(1, Math.max(0, energy * 0.85))
          const dr = Math.round(goldR + (bronzeR - goldR) * dotMix * 0.65)
          const dg = Math.round(goldG + (bronzeG - goldG) * dotMix * 0.65)
          const db = Math.round(goldB + (bronzeB - goldB) * dotMix * 0.65)
          const alpha = 0.2 + energy * 0.38

          ctx.fillStyle = `rgba(${dr},${dg},${db},${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(cx, cy, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.restore()

      // Step 4: Optional Champagne tint overlay (applied only if tintOpacity > 0)
      if (config.tintOpacity > 0) {
        ctx.save()
        ctx.globalCompositeOperation = config.overlayBlend
        ctx.globalAlpha = config.tintOpacity / 100
        ctx.fillStyle = `rgb(${tintRgb[0]},${tintRgb[1]},${tintRgb[2]})`
        ctx.fillRect(0, 0, width, height)
        ctx.restore()
      }

      // Step 5: Post-processing effects (only applied when enabled)
      const pfx = config.pfx
      if (pfx.scanLines.enabled) {
        ctx.save()
        ctx.fillStyle = `rgba(27,27,27,${(pfx.scanLines.intensity / 100) * 0.12})`
        for (let y = 0; y < height; y += 4) ctx.fillRect(0, y, width, 1)
        ctx.restore()
      }
      if (pfx.vignette.enabled) {
        const vig = ctx.createRadialGradient(
          width * 0.5,
          height * 0.5,
          Math.min(width, height) * 0.3,
          width * 0.5,
          height * 0.5,
          Math.max(width, height) * 0.72
        )
        vig.addColorStop(0, 'rgba(247,243,235,0)')
        vig.addColorStop(1, `rgba(155,120,73,${(pfx.vignette.intensity / 100) * 0.22})`)
        ctx.fillStyle = vig
        ctx.fillRect(0, 0, width, height)
      }
      if (pfx.bloom.enabled) {
        ctx.save()
        ctx.globalCompositeOperation = 'screen'
        ctx.globalAlpha = (pfx.bloom.intensity / 100) * 0.28
        ctx.filter = 'blur(8px)'
        ctx.drawImage(canvas, 0, 0, width, height)
        ctx.restore()
      }
      if ((pfx.filmGrain.enabled || config.gradientSource.grain > 0) && grainCanvas) {
        ctx.save()
        ctx.globalCompositeOperation = 'multiply'
        const gAlpha = pfx.filmGrain.enabled
          ? (pfx.filmGrain.intensity / 100) * 0.08
          : (config.gradientSource.grain / 100) * 0.035
        ctx.globalAlpha = gAlpha
        const pat = ctx.createPattern(grainCanvas, 'repeat')
        if (pat) {
          ctx.fillStyle = pat
          ctx.fillRect(0, 0, width, height)
        }
        ctx.restore()
      }
      if (pfx.filmDust.enabled) {
        const count = Math.max(2, Math.floor(pfx.filmDust.intensity / 10))
        ctx.save()
        ctx.fillStyle = 'rgba(155,120,73,0.16)'
        for (let i = 0; i < count; i++) {
          const dx = hash2d(i, Math.floor(elapsed * 2), 19) * width
          const dy = hash2d(i + 3, Math.floor(elapsed * 2), 41) * height
          ctx.fillRect(dx, dy, 1.5, 1.5)
        }
        ctx.restore()
      }

      // Step 6: Optional soft champagne-gold lighting points
      if (config.lights.enabled && config.lights.points.length) {
        ctx.save()
        ctx.globalCompositeOperation = 'screen'
        for (const pt of config.lights.points) {
          const lx = pt.x * width
          const ly = pt.y * height
          const lr = pt.radius * Math.max(width, height)
          const lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, lr)
          lg.addColorStop(0, `rgba(241,227,197,${pt.intensity * 0.45})`)
          lg.addColorStop(1, 'rgba(241,227,197,0)')
          ctx.fillStyle = lg
          ctx.fillRect(0, 0, width, height)
        }
        ctx.restore()
      }

      // Step 7: Optional reveal mask
      if (config.mask.enabled && maskImg && maskImg.complete) {
        ctx.save()
        ctx.globalCompositeOperation = config.mask.invert ? 'destination-out' : 'destination-in'
        ctx.drawImage(maskImg, 0, 0, width, height)
        ctx.restore()
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
      lastTime = now
      if (!isHidden) renderFrame(dt)
      raf = window.requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      isHidden = document.hidden
      if (!isHidden) lastTime = performance.now()
    }

    const onResize = () => {
      resize()
      renderFrame(0.016)
    }

    resize()
    renderFrame(0.016)

    if (config.animated && !prefersReduced) {
      lastTime = performance.now()
      raf = window.requestAnimationFrame(tick)
    }

    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [config])

  return (
    <div className="cg-dotfield-bg" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
