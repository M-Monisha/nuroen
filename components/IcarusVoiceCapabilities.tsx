'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AudioLines,
  CheckCircle2,
  Layers,
  Mic,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react'

// Subtle dotted waveform column heights (number of stacked dots from center)
const WAVE_BARS = [
  1, 1, 2, 1, 2, 3, 2, 4, 3, 5, 4, 6, 8, 5, 7, 9, 6, 4, 7, 5, 3, 4, 2, 3, 2, 1, 2, 1,
]

const VALUE_POINTS = [
  "A lending workflow can collect an applicant's initial information, identify missing documentation and prepare a case for review.",
  'A service operation can capture a request, retrieve relevant guidance and prepare an escalation.',
  'Neither example requires the voice agent to make unrestricted decisions.',
]

export default function IcarusVoiceCapabilities() {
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
      { threshold: 0.16 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`ivc-root${visible ? ' is-visible' : ''}`}
      aria-label="Icarus Voice capabilities"
    >
      {/* Left editorial column */}
      <div className="ivc-left">
        <span className="ivc-badge">
          <Mic size={14} strokeWidth={1.85} aria-hidden="true" />
          Voice Capabilities
        </span>
        <h2>
          Operational voice,
          <br />
          built for the enterprise
        </h2>
        <p className="ivc-lead">
          Practical voice workflows that create business value, with the controls and safeguards
          enterprises expect.
        </p>

        {/* Animated monochrome dotted audio waveform */}
        <div className="ivc-wave" aria-hidden="true">
          {WAVE_BARS.map((dots, i) => (
            <span
              key={i}
              className="ivc-wave-col"
              style={{
                ['--ivc-dots' as string]: dots,
                animationDelay: `${(i * 0.09).toFixed(2)}s`,
                animationDuration: `${(1.8 + (i % 5) * 0.24).toFixed(2)}s`,
              }}
            >
              {Array.from({ length: dots }).map((_, d) => (
                <i key={d} />
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Right vertically stacked panels */}
      <div className="ivc-right">
        {/* Panel 1 — Light */}
        <article className="ivc-panel ivc-light">
          <span className="ivc-icon-tile" aria-hidden="true">
            <AudioLines size={22} strokeWidth={1.75} />
          </span>
          <div className="ivc-panel-body">
            <h3>Where voice creates value</h3>
            <ul className="ivc-checks">
              {VALUE_POINTS.map(text => (
                <li key={text}>
                  <CheckCircle2 size={17} strokeWidth={1.75} aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Panel 2 — Dark charcoal */}
        <article className="ivc-panel ivc-dark">
          <span className="ivc-icon-tile ivc-icon-dark" aria-hidden="true">
            <ShieldCheck size={22} strokeWidth={1.75} />
          </span>
          <div className="ivc-panel-body">
            <h3>Voice with enterprise control</h3>
            <div className="ivc-dark-cols">
              <div className="ivc-dark-item">
                <span className="ivc-mini-icon" aria-hidden="true">
                  <Layers size={17} strokeWidth={1.75} />
                </span>
                <p>
                  Design consent, identity verification, data minimization, recording, retention,
                  escalation and action permissions around the use case.
                </p>
              </div>
              <span className="ivc-dark-div" aria-hidden="true" />
              <div className="ivc-dark-item">
                <span className="ivc-mini-icon" aria-hidden="true">
                  <SlidersHorizontal size={17} strokeWidth={1.75} />
                </span>
                <p>Validate telephony, model and language compatibility before rollout.</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
