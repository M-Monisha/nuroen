'use client'

import { useEffect, useRef } from 'react'
import {
  clamp,
  createDustParticles,
  renderFrame,
  sampleTimeline,
} from '@/components/processFlow3D'

interface ProcessFlowProps {
  heading: string
  steps: string[]
  note: string
}

export default function ProcessFlow({ heading, steps, note }: ProcessFlowProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stickyRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stageListRef = useRef<HTMLOListElement | null>(null)
  const rowRefs = useRef<(HTMLLIElement | null)[]>([])
  const barFillRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const sticky = stickyRef.current
    const canvas = canvasRef.current
    if (!section || !sticky || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const particles = createDustParticles(64)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let viewW = 1280
    let viewH = 720
    let dpr = 1

    const isMobileLayout = () => window.innerWidth < 900

    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = isMobileLayout() ? canvas.getBoundingClientRect() : sticky.getBoundingClientRect()
      const nextW = Math.max(1, Math.round(rect.width || window.innerWidth))
      const nextH = Math.max(1, Math.round(rect.height || 300))
      if (nextW === viewW && nextH === viewH && canvas.width === Math.round(nextW * dpr)) return
      viewW = nextW
      viewH = nextH
      canvas.width = Math.round(viewW * dpr)
      canvas.height = Math.round(viewH * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const computeStageAnchor = (anchorStage: number): { y: number; leftX: number } => {
      const listEl = stageListRef.current
      if (!listEl) return { y: viewH * 0.46, leftX: viewW * 0.63 }
      const stickyRect = sticky.getBoundingClientRect()
      const listRect = listEl.getBoundingClientRect()
      const leftX = listRect.left - stickyRect.left

      const idx0 = Math.max(0, Math.min(steps.length - 1, Math.floor(anchorStage)))
      const idx1 = Math.max(0, Math.min(steps.length - 1, Math.ceil(anchorStage)))
      const frac = anchorStage - idx0

      const el0 = rowRefs.current[idx0]
      const el1 = rowRefs.current[idx1]
      if (!el0 || !el1) return { y: viewH * 0.46, leftX }

      const r0 = el0.getBoundingClientRect()
      const r1 = el1.getBoundingClientRect()
      const y0 = r0.top - stickyRect.top + r0.height * 0.5
      const y1 = r1.top - stickyRect.top + r1.height * 0.5
      return { y: y0 + (y1 - y0) * frac, leftX }
    }

    const applyProgress = (p: number) => {
      const state = sampleTimeline(p)
      const isMobile = isMobileLayout()
      const { y: anchorY, leftX: listLeftX } = isMobile
        ? { y: viewH * 0.5, leftX: viewW }
        : computeStageAnchor(state.leaderAnchorStage)

      renderFrame(ctx, viewW, viewH, state, particles, anchorY, listLeftX, isMobile)

      rowRefs.current.forEach((row, i) => {
        if (!row) return
        const isActive = state.activeStage === i
        const isDone = state.activeStage > i
        const isUpcoming = state.activeStage < i
        row.classList.toggle('is-active', isActive)
        row.classList.toggle('is-done', isDone)
        row.classList.toggle('is-upcoming', isUpcoming)
      })

      if (barFillRef.current) {
        barFillRef.current.style.transform = `scaleX(${clamp(p).toFixed(4)})`
      }
    }

    resizeCanvas()

    if (prefersReduced) {
      applyProgress(1)
      rowRefs.current.forEach((row, i) => {
        if (!row) return
        row.classList.remove('is-upcoming')
        row.classList.toggle('is-active', i === steps.length - 1)
        row.classList.toggle('is-done', i < steps.length - 1)
      })
      return
    }

    let raf: number | null = null
    let targetP = 0
    let currentP = 0
    let initialized = false

    const EPS = 2
    const MAX_STEP_RATIO = 0.032
    const LERP_FACTOR = 0.14
    const EXIT_TOP_THRESHOLD = 0.02
    const EXIT_BOTTOM_THRESHOLD = 0.97

    const getMetrics = () => {
      const nav = document.querySelector<HTMLElement>('.nv')
      const navH = nav ? nav.getBoundingClientRect().height : 64
      const mobile = isMobileLayout()

      sticky.style.top = `${navH}px`
      sticky.style.height = mobile
        ? `calc(100svh - ${navH}px)`
        : `calc(100vh - ${navH}px)`

      const rect = section.getBoundingClientRect()
      const scrollY = window.scrollY
      const pinTop = scrollY + rect.top - navH
      const travel = Math.max(1, section.offsetHeight - sticky.offsetHeight)
      const pinBottom = pinTop + travel
      const rawP = clamp((navH - rect.top) / travel)

      return { scrollY, pinTop, pinBottom, travel, rawP, mobile }
    }

    const tick = () => {
      const m = getMetrics()
      resizeCanvas()
      targetP = m.rawP

      if (!initialized) {
        currentP = targetP
        initialized = true
      } else {
        const diff = targetP - currentP
        const factor = m.mobile ? 0.18 : LERP_FACTOR
        if (Math.abs(diff) < 0.0005) {
          currentP = targetP
        } else {
          currentP += diff * factor
        }
      }

      applyProgress(currentP)

      if (Math.abs(targetP - currentP) >= 0.0005) {
        raf = window.requestAnimationFrame(tick)
      } else {
        raf = null
      }
    }

    const scheduleTick = () => {
      if (raf === null) raf = window.requestAnimationFrame(tick)
    }

    const onResize = () => {
      resizeCanvas()
      scheduleTick()
    }

    // Desktop-only progressive wheel containment so touch/mobile scrolling stays completely native
    const onWheel = (e: WheelEvent) => {
      if (isMobileLayout()) return
      if (e.ctrlKey || e.metaKey || e.defaultPrevented) return
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return

      const m = getMetrics()
      const rawDelta =
        e.deltaMode === 1
          ? e.deltaY * 16
          : e.deltaMode === 2
            ? e.deltaY * (window.innerHeight || 800)
            : e.deltaY

      if (Math.abs(rawDelta) < 0.01) return

      const { scrollY, pinTop, pinBottom, travel } = m
      const maxStepPx = Math.max(36, travel * MAX_STEP_RATIO)
      const stepPx = Math.sign(rawDelta) * Math.min(Math.abs(rawDelta), maxStepPx)

      const jumpTo = (top: number) => {
        window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
        scheduleTick()
      }

      if (scrollY < pinTop - EPS) {
        if (rawDelta > 0 && scrollY + rawDelta >= pinTop - EPS) {
          e.preventDefault()
          jumpTo(pinTop)
        }
        return
      }

      if (scrollY > pinBottom + EPS) {
        if (rawDelta < 0 && scrollY + rawDelta <= pinBottom + EPS) {
          e.preventDefault()
          jumpTo(pinBottom)
        }
        return
      }

      if (rawDelta > 0) {
        if (scrollY < pinBottom - EPS) {
          e.preventDefault()
          jumpTo(Math.min(pinBottom, scrollY + stepPx))
          return
        }
        if (initialized && currentP < EXIT_BOTTOM_THRESHOLD) {
          e.preventDefault()
          scheduleTick()
        }
        return
      }

      if (rawDelta < 0) {
        if (scrollY > pinTop + EPS) {
          e.preventDefault()
          jumpTo(Math.max(pinTop, scrollY + stepPx))
          return
        }
        if (initialized && currentP > EXIT_TOP_THRESHOLD) {
          e.preventDefault()
          scheduleTick()
        }
      }
    }

    tick()
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', scheduleTick, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', scheduleTick)
      window.removeEventListener('resize', onResize)
      if (raf !== null) window.cancelAnimationFrame(raf)
    }
  }, [steps.length])

  return (
    <section ref={sectionRef} className="pf-track" aria-labelledby="pf-heading">
      <div ref={stickyRef} className="pf-sticky">
        <canvas
          ref={canvasRef}
          className="pf-canvas"
          role="img"
          aria-label="3D animated Nuroen logo spinning across X, Y and Z axes through the five methodology stages"
        />

        {/* Always-visible top-left section eyebrow */}
        <div className="pf-topbar">
          <span className="pf-brand-tag">NUROEN</span>
          <span className="pf-top-slash" aria-hidden="true">/</span>
          <h2 id="pf-heading" className="pf-top-heading">{heading}</h2>
        </div>

        {/* Right-side (desktop) / compact stacked (mobile) synchronized 5-stage list */}
        <ol ref={stageListRef} className="pf-stages">
          {steps.map((step, i) => (
            <li
              key={step}
              ref={el => { rowRefs.current[i] = el }}
              className={`pf-stage-row${i === 0 ? ' is-active' : ' is-upcoming'}`}
            >
              <span className="pf-row-num">0{i + 1}</span>
              <span className="pf-row-label">{step}</span>
            </li>
          ))}
        </ol>

        {/* Architectural editorial note strip (matches drafting HUD tone, zero boxy card) */}
        <div className="pf-bottom">
          <div className="pf-progress" aria-hidden="true">
            <i ref={barFillRef} />
          </div>
          <div className="pf-note-row">
            <span className="pf-note-tag">
              <i aria-hidden="true" />
              <span>PRINCIPLE</span>
            </span>
            <p className="pf-note">
              {note.includes('the business problem, not the technology') ? (
                <>
                  {note.split('the business problem, not the technology')[0]}
                  <strong>the business problem, not the technology</strong>
                  {note.split('the business problem, not the technology')[1]}
                </>
              ) : (
                note
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
