'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function MobileSnapStrip({
  className,
  count,
  label,
  children,
}: {
  className: string
  count: number
  label: string
  children: ReactNode
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = trackRef.current
    if (!el || count <= 1) return

    let raf = 0
    const sync = () => {
      raf = 0
      if (window.innerWidth > 640) return
      const kids = [...el.children] as HTMLElement[]
      if (!kids.length) return
      const elLeft = el.scrollLeft + 24
      let best = 0
      let bestDist = Infinity
      kids.forEach((child, i) => {
        const d = Math.abs(child.offsetLeft - elLeft)
        if (d < bestDist) {
          bestDist = d
          best = i
        }
      })
      setActive(best)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync)
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [count])

  const goTo = (idx: number) => {
    const el = trackRef.current
    if (!el) return
    const child = el.children[idx] as HTMLElement | undefined
    if (!child) return
    el.scrollTo({ left: Math.max(0, child.offsetLeft - 18), behavior: 'smooth' })
  }

  return (
    <div className="cs-snap-wrap">
      {count > 1 && (
        <div className="cs-snap-cue" aria-hidden="true">
          <span className="cs-snap-count">{active + 1} of {count}</span>
          <span className="cs-snap-hint">
            {active < count - 1 ? 'Swipe →' : '← Swipe'}
          </span>
        </div>
      )}
      <div ref={trackRef} className={`${className} cs-snap-track`}>
        {children}
      </div>
      {count > 1 && (
        <div className="cs-snap-dots" aria-label={label}>
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`cs-snap-dot${active === i ? ' is-active' : ''}`}
              aria-label={`Slide ${i + 1} of ${count}`}
              aria-current={active === i ? 'true' : undefined}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
