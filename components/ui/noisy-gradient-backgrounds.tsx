'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

export type GradientType = 'radial-gradient' | 'linear-gradient' | 'conic-gradient'

export type GradientOrigin =
  | 'bottom-middle'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-middle'
  | 'top-left'
  | 'top-right'
  | 'left-middle'
  | 'right-middle'
  | 'center'

export interface GradientStop {
  color: string
  stop: string
}

export interface NoiseProps {
  patternSize?: number
  patternScaleX?: number
  patternScaleY?: number
  patternRefreshInterval?: number
  patternAlpha?: number
  intensity?: number
}

export interface GradientBackgroundProps {
  gradientType?: GradientType
  gradientSize?: string
  gradientOrigin?: GradientOrigin
  colors?: GradientStop[]
  baseColor?: string
  enableNoise?: boolean
  noisePatternSize?: number
  noisePatternScaleX?: number
  noisePatternScaleY?: number
  noisePatternRefreshInterval?: number
  noisePatternAlpha?: number
  noiseIntensity?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
  customGradient?: string | null
}

// Default lilac mist palette (see the LILAC RULE in app/globals.css)
// Lilac White #F8F2F8, Light Lilac #ECE0ED, Soft Lilac #DECDDE,
// Lilac Grey #AC9BAC, Muted Mauve #8E7E8E, Charcoal #1B1B1B (contrast ref)
export const STONE_GREY_GRADIENT_COLORS: GradientStop[] = [
  { color: 'rgba(142, 126, 142, 0.12)', stop: '0%' },   // Muted Mauve #8E7E8E (subtle)
  { color: 'rgba(172, 155, 172, 0.14)', stop: '22%' },  // Lilac Grey #AC9BAC (subtle)
  { color: 'rgba(222, 205, 222, 0.22)', stop: '48%' },  // Soft Lilac #DECDDE
  { color: 'rgba(236, 224, 237, 0.35)', stop: '74%' },  // Light Lilac #ECE0ED
  { color: 'rgba(248, 242, 248, 1)', stop: '100%' },    // Lilac White #F8F2F8
]

function Noise({
  patternSize = 100,
  patternScaleX = 1,
  patternScaleY = 1,
  patternRefreshInterval = 2,
  patternAlpha = 7,
  intensity = 0.45,
}: NoiseProps) {
  const grainRef = useRef<HTMLCanvasElement>(null)
  const canvasCssSizeRef = useRef({ width: 0, height: 0 })

  useEffect(() => {
    const canvas = grainRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let frame = 0
    let isHidden = document.hidden
    const patternCanvas = document.createElement('canvas')
    patternCanvas.width = patternSize
    patternCanvas.height = patternSize

    const patternCtx = patternCanvas.getContext('2d')
    if (!patternCtx) return

    const patternData = patternCtx.createImageData(patternSize, patternSize)
    const patternPixelDataLength = patternSize * patternSize * 4

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      let newCssWidth = window.innerWidth
      let newCssHeight = window.innerHeight

      if (canvas.parentElement) {
        const parentRect = canvas.parentElement.getBoundingClientRect()
        newCssWidth = Math.max(1, parentRect.width)
        newCssHeight = Math.max(1, parentRect.height)
      }

      canvasCssSizeRef.current = { width: newCssWidth, height: newCssHeight }
      canvas.width = Math.floor(newCssWidth * dpr)
      canvas.height = Math.floor(newCssHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const updatePattern = () => {
      for (let i = 0; i < patternPixelDataLength; i += 4) {
        // Subtle lilac-tinted monochrome grain
        const value = Math.min(255, Math.random() * 255 * intensity)
        patternData.data[i] = value
        patternData.data[i + 1] = value * 0.95
        patternData.data[i + 2] = value
        patternData.data[i + 3] = patternAlpha
      }
      patternCtx.putImageData(patternData, 0, 0)
    }

    const drawGrain = () => {
      const { width: cssWidth, height: cssHeight } = canvasCssSizeRef.current
      if (cssWidth === 0 || cssHeight === 0) return

      ctx.clearRect(0, 0, cssWidth, cssHeight)
      ctx.save()

      const safePatternScaleX = Math.max(0.001, patternScaleX)
      const safePatternScaleY = Math.max(0.001, patternScaleY)
      ctx.scale(safePatternScaleX, safePatternScaleY)

      const fillPattern = ctx.createPattern(patternCanvas, 'repeat')
      if (fillPattern) {
        ctx.fillStyle = fillPattern
        ctx.fillRect(0, 0, cssWidth / safePatternScaleX, cssHeight / safePatternScaleY)
      }

      ctx.restore()
    }

    let animationFrameId = 0
    const loop = () => {
      if (
        !isHidden &&
        canvasCssSizeRef.current.width > 0 &&
        canvasCssSizeRef.current.height > 0 &&
        frame % patternRefreshInterval === 0
      ) {
        updatePattern()
        drawGrain()
      }
      frame++
      animationFrameId = window.requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      isHidden = document.hidden
    }

    const onResize = () => {
      resize()
      drawGrain()
    }

    resize()
    updatePattern()
    drawGrain()

    if (!prefersReduced && patternRefreshInterval > 0) {
      animationFrameId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId)
    }
  }, [patternSize, patternScaleX, patternScaleY, patternRefreshInterval, patternAlpha, intensity])

  return <canvas className="ngb-canvas" ref={grainRef} aria-hidden="true" />
}

function getGradientPosition(origin: GradientOrigin): string {
  const positions: Record<GradientOrigin, string> = {
    'bottom-middle': '50% 101%',
    'bottom-left': '0% 101%',
    'bottom-right': '100% 101%',
    'top-middle': '50% -1%',
    'top-left': '0% -1%',
    'top-right': '100% -1%',
    'left-middle': '-1% 50%',
    'right-middle': '101% 50%',
    center: '50% 50%',
  }
  return positions[origin] || positions['bottom-middle']
}

function GradientBackground({
  gradientType = 'radial-gradient',
  gradientSize = '125% 125%',
  gradientOrigin = 'bottom-middle',
  colors = STONE_GREY_GRADIENT_COLORS,
  baseColor = '#F8F2F8',
  enableNoise = true,
  noisePatternSize = 100,
  noisePatternScaleX = 1,
  noisePatternScaleY = 1,
  noisePatternRefreshInterval = 2,
  noisePatternAlpha = 7,
  noiseIntensity = 0.45,
  className = '',
  style = {},
  children,
  customGradient = null,
}: GradientBackgroundProps) {
  const generateGradient = (): string => {
    if (customGradient) return customGradient

    const position = getGradientPosition(gradientOrigin)
    const colorStops = colors.map(({ color, stop }) => `${color} ${stop}`).join(', ')

    if (gradientType === 'radial-gradient') {
      return `radial-gradient(${gradientSize} at ${position}, ${colorStops})`
    }
    if (gradientType === 'linear-gradient') {
      const angleMap: Record<GradientOrigin, string> = {
        'bottom-middle': '0deg',
        'bottom-left': '45deg',
        'bottom-right': '315deg',
        'top-middle': '180deg',
        'top-left': '135deg',
        'top-right': '225deg',
        'left-middle': '90deg',
        'right-middle': '270deg',
        center: '0deg',
      }
      const angle = angleMap[gradientOrigin] || angleMap['bottom-middle']
      return `linear-gradient(${angle}, ${colorStops})`
    }
    if (gradientType === 'conic-gradient') {
      return `conic-gradient(from 0deg at ${position}, ${colorStops})`
    }

    return `${gradientType}(${colorStops})`
  }

  const gradientStyle: CSSProperties = {
    backgroundColor: baseColor,
    backgroundImage: generateGradient(),
    ...style,
  }

  return (
    <div
      className={`ngb-bg${className ? ` ${className}` : ''}`}
      style={gradientStyle}
      aria-hidden={children ? undefined : true}
    >
      {enableNoise && (
        <Noise
          patternSize={noisePatternSize}
          patternScaleX={noisePatternScaleX}
          patternScaleY={noisePatternScaleY}
          patternRefreshInterval={noisePatternRefreshInterval}
          patternAlpha={noisePatternAlpha}
          intensity={noiseIntensity}
        />
      )}
      {children}
    </div>
  )
}

export { GradientBackground, Noise }
