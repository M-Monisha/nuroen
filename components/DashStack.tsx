'use client'
import Image from 'next/image'
import { useState } from 'react'

const shots = ['Agent builder canvas', 'Agent OS home dashboard', 'Describe an agent', 'Action waiting for approval', 'Ops Workbench unified view']

export default function DashStack() {
  const [front, setFront] = useState(0)
  const next = () => setFront(f => (f + 1) % shots.length)
  return (
    <div className="wrap ds">
      <div className="ds-deck">
        {shots.map((name, i) => {
          const d = (i - front + shots.length) % shots.length
          return (
            <button key={name} type="button" className="ds-card" onClick={next} tabIndex={d ? -1 : 0} aria-hidden={d ? true : undefined}
              aria-label={`${name}. Show next dashboard`}
              style={{ zIndex: shots.length - d, transform: `translateY(${-d * 18}px) scale(${1 - d * 0.045})` }}>
              <Image src={`/img/dash/${i + 1}.png`} alt={name} width={2000} height={1250} sizes="(max-width: 1100px) 100vw, 1040px" priority={i === 0} />
            </button>
          )
        })}
      </div>
    </div>
  )
}
