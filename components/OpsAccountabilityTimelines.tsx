'use client'

import { useEffect, useRef } from 'react'

interface TimelineEntry {
  num: string
  title: string
  desc: string
}

interface TimelineColumn {
  id: string
  heading: string
  entries: TimelineEntry[]
}

const COLUMNS: TimelineColumn[] = [
  {
    id: 'where-it-fits',
    heading: 'Where it fits',
    entries: [
      {
        num: '01',
        title: 'Incident to insight',
        desc: 'An IT operations team might begin with incident triage: a signal is enriched with monitoring data and ticket history, a relevant runbook is retrieved, and a human receives an evidence-backed recommendation.',
      },
      {
        num: '02',
        title: 'Verify and apply',
        desc: 'An approved update can then be verified against the source system.',
      },
    ],
  },
  {
    id: 'accountability',
    heading: 'Built for operational accountability',
    entries: [
      {
        num: '01',
        title: 'Focused objective',
        desc: 'The objective is not another monitoring dashboard.',
      },
      {
        num: '02',
        title: 'Connected workflow',
        desc: 'It is an operational workspace in which the signal, investigation, action and evidence can be connected.',
      },
      {
        num: '03',
        title: 'Systems of record',
        desc: 'Existing monitoring, IT service management and collaboration tools remain systems of record.',
      },
    ],
  },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function OpsAccountabilityTimelines() {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const entryRefs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const applyProgress = (p: number) => {
      let flatIdx = 0
      COLUMNS.forEach(col => {
        col.entries.forEach((_, idx) => {
          const entry = entryRefs.current[flatIdx++]
          if (!entry) return
          const segStart = idx / Math.max(1, col.entries.length - 1) * 0.72
          const segEnd = segStart + 0.36
          const segP = clamp((p - segStart) / Math.max(0.01, segEnd - segStart))
          entry.style.setProperty('--oat-seg', segP.toFixed(4))
          entry.classList.toggle('is-shown', p >= segStart * 0.65)
        })
      })
    }

    if (prefersReduced) {
      applyProgress(1)
      return
    }

    let raf: number | null = null
    const update = () => {
      raf = null
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const start = vh * 0.92
      const end = vh * 0.34
      const p = clamp((start - rect.top) / Math.max(1, start - end))
      applyProgress(p)
    }

    const onScrollOrResize = () => {
      if (raf === null) raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      if (raf !== null) window.cancelAnimationFrame(raf)
    }
  }, [])

  let flatIdx = 0

  return (
    <div ref={rootRef} className="oat-grid">
      {COLUMNS.map(col => (
        <section className="oat-card" key={col.id} aria-labelledby={`oat-${col.id}`}>
          <div className="oat-head">
            <span className="oat-logo-tile" aria-hidden="true">
              <img
                src="/img/symbol_black.png"
                alt=""
                width={24}
                height={24}
                className="oat-logo"
              />
            </span>
            <h2 id={`oat-${col.id}`}>{col.heading}</h2>
          </div>

          <div className="oat-tl-wrap">
            <ol className="oat-list">
              {col.entries.map(entry => {
                const currentIdx = flatIdx++
                return (
                  <li
                    key={entry.num}
                    ref={el => {
                      entryRefs.current[currentIdx] = el
                    }}
                    className="oat-item"
                  >
                    <span className="oat-num" aria-hidden="true">
                      {entry.num}
                    </span>
                    <div className="oat-copy">
                      <h3>{entry.title}</h3>
                      <p>{entry.desc}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      ))}
    </div>
  )
}
