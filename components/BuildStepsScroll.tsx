'use client'
import { useEffect, useRef } from 'react'

const STEPS = [
  {
    title: '1. Build',
    body: 'Describe the work in plain language, or start from a prebuilt agent.',
    items: [
      '113 prebuilt agents across HR, IT, Finance, Manufacturing and Marketing',
      'Web platform and IDE',
    ],
  },
  {
    title: '2. Govern',
    body: 'Decide what each agent may do, and when a person must approve.',
    items: [
      "Rules, and steps that need a person's approval",
      'A spending limit for each agent',
    ],
  },
  {
    title: '3. Run',
    body: 'Agents work across your connected systems, with only as much freedom as you give them.',
    items: [
      'Freedom levels from L0 (manual) to L3 (full, capped)',
      'A stop button for any agent, any time',
    ],
  },
  {
    title: '4. Prove',
    body: 'Every step is written down, so auditors can see what happened and who approved it.',
    items: [
      "A record built so past steps can't be quietly changed",
      "Download it into your security team's tools",
    ],
  },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function BuildStepsScroll() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const railRef = useRef<HTMLDivElement | null>(null)
  const fillRef = useRef<HTMLElement | null>(null)
  const articleRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    let raf: number | null = null

    const update = () => {
      raf = null
      const section = sectionRef.current
      const wrap = wrapRef.current
      const rail = railRef.current
      const fill = fillRef.current
      if (!section || !wrap || !rail || !fill) return

      const isMobile = window.innerWidth < 900
      if (isMobile) {
        fill.style.width = ''
        articleRefs.current.forEach(a => a?.classList.add('on'))
        return
      }

      const nav = document.querySelector<HTMLElement>('.nv')
      const navH = nav ? nav.getBoundingClientRect().height : 68
      const rect = section.getBoundingClientRect()
      const travel = section.offsetHeight - wrap.offsetHeight
      const p = travel > 0 ? clamp((navH - rect.top) / travel) : 1

      fill.style.width = `${(p * 100).toFixed(2)}%`

      const railW = rail.offsetWidth
      const railLeft = rail.offsetLeft

      articleRefs.current.forEach((article, i) => {
        if (!article) return
        const dotPos = railW > 0 ? clamp((article.offsetLeft - railLeft) / railW) : i / (STEPS.length - 1)
        const active = i === 0 ? p >= 0.005 : p >= dotPos
        article.classList.toggle('on', active)
      })
    }

    const onScrollOrResize = () => {
      if (raf === null) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize)

    return () => {
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={sectionRef} className="band mist build-scroll" data-scroll-section>
      <div ref={wrapRef} className="wrap build-scroll-wrap">
        <div className="head">
          <div className="lbl">How it works</div>
          <h2 style={{ marginTop: 14 }}>Build agents within the boundaries of your business</h2>
        </div>
        <div className="steps" data-scroll-steps>
          <div ref={railRef} className="rail"><i ref={fillRef} /></div>
          {STEPS.map((step, i) => (
            <article key={step.title} ref={el => { articleRefs.current[i] = el }}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <ul>
                {step.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
