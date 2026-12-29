'use client'
import Image from 'next/image'
import { useState } from 'react'

const SHOTS = [
  { n: '01', alt: 'Nuroen Agent OS home dashboard' },
  { n: '06', alt: 'Agent builder canvas' },
  { n: '04', alt: 'An action waiting for approval' },
  { n: '05', alt: 'Audit trail of a run' },
]

export default function HeroStack() {
  const [front, setFront] = useState(0)
  return (
    <div className="hstack">
      <div className="hdeck">
        {SHOTS.map((s, i) => {
          const pos = (i - front + SHOTS.length) % SHOTS.length
          return (
            <button key={s.n} type="button" className="hcard" data-pos={pos}
              aria-label={pos === 0 ? `${s.alt}. Show the next screen` : `Show ${s.alt}`}
              onClick={() => setFront(pos === 0 ? (i + 1) % SHOTS.length : i)}>
              <Image src={`/img/app/light-${s.n}.webp`} alt="" width={2880} height={1800}
                sizes="(max-width:900px) 90vw, 50vw" loading="eager" />
            </button>
          )
        })}
      </div>
      <p className="hcap" aria-live="polite">{SHOTS[front].alt} · Click to see the next · Sample data</p>
    </div>
  )
}
