'use client'

import { useEffect, useRef, useState } from 'react'
import { Layers, Share2 } from 'lucide-react'

const FEATURES = [
  {
    id: 'foundation',
    title: 'Open-weight foundation',
    desc: 'ICARUS is designed around a Qwen3 32B-class open-weight foundation, with enterprise-focused adaptation and deployment on enterprise-controlled infrastructure.',
    icon: Layers,
  },
  {
    id: 'training',
    title: 'Training design',
    desc: 'Its training design emphasizes curated domain instruction data and validated synthetic scenarios, using schema, execution and evidence-grounding checks where applicable.',
    icon: Share2,
  },
]

export default function IcarusOverview() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`ico-card${visible ? ' is-visible' : ''}`}
      aria-label="ICARUS overview"
    >
      <div className="ico-left">
        <div className="ico-eyebrow">
          <span>ICARUS</span>
          <i aria-hidden="true" />
        </div>
        <h3>An enterprise model built for controlled environments</h3>
        <p>
          The objective is a focused enterprise model that can operate alongside the
          customer&rsquo;s knowledge, deterministic logic, approved tools and specialized models.
        </p>
      </div>

      <span className="ico-div" aria-hidden="true" />

      <div className="ico-right">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          return (
            <div
              className="ico-feature"
              key={f.id}
              style={{ transitionDelay: `${0.14 + i * 0.12}s` }}
            >
              <span className="ico-icon" aria-hidden="true">
                <Icon size={21} strokeWidth={1.75} />
              </span>
              <div className="ico-copy">
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
