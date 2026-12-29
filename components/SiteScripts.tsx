'use client'
import { useEffect } from 'react'

export default function SiteScripts() {
  useEffect(() => {
    // ── Scroll-driven CSS variable animations ──────────────────────────────
    const clamp = (v: number) => Math.min(1, Math.max(0, v))
    let raf: number | null = null
    const rows = [...document.querySelectorAll<HTMLElement>('#log .row')]
    const ledger = document.getElementById('ledger')
    const mobile = () => window.innerWidth < 900
    const scrollSections = [...document.querySelectorAll<HTMLElement>('[data-scroll-section]')]

    function tick() {
      raf = null
      const vh = window.innerHeight
      document.querySelectorAll<HTMLElement>('[data-scene]').forEach(el => {
        let p: number
        if (mobile()) {
          p = 1
        } else {
          const r = el.getBoundingClientRect()
          const t = r.height - vh
          p = t > 0 ? clamp(-r.top / t) : clamp((vh - r.top) / (vh + r.height))
        }
        el.style.setProperty('--p', p.toFixed(4))
        if (el === ledger) {
          const n = mobile() ? rows.length : Math.floor(clamp((p - .08) / .7) * rows.length + .0001)
          rows.forEach((x, i) => x.classList.toggle('on', i < n))
        }
      })
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--p', clamp((vh * .92 - r.top) / (vh * .55)).toFixed(3))
      })
      scrollSections.forEach(section => {
        const steps = section.querySelector<HTMLElement>('[data-scroll-steps]')
        if (!steps) return
        const articles = [...steps.querySelectorAll<HTMLElement>('article')]
        let p = 1
        if (!mobile()) {
          const r = section.getBoundingClientRect()
          const range = section.offsetHeight - vh
          p = range > 0 ? clamp((90 - r.top) / range) : 1
        }
        steps.style.setProperty('--p', p.toFixed(4))
        articles.forEach((article, i) => {
          const threshold = i === 0 ? 0 : i / 3
          article.classList.toggle('on', p >= threshold)
        })
      })
    }

    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    window.addEventListener('scroll', on, { passive: true, capture: true })
    window.addEventListener('resize', on)
    tick()

    // ── Hero run widget ────────────────────────────────────────────────────
    const run = document.querySelector<HTMLElement>('.run')
    let runTimer: ReturnType<typeof setTimeout> | null = null
    if (run) runTimer = setTimeout(() => run.classList.add('ok'), 4200)

    // ── Form validation ────────────────────────────────────────────────────
    const okEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    document.querySelectorAll<HTMLFormElement>('form[data-form]').forEach(f => {
      const msg = f.querySelector<HTMLElement>('.msg')
      f.addEventListener('submit', e => {
        e.preventDefault()
        const need = [...f.querySelectorAll<HTMLInputElement>('[required]')]
        const bad = need.find(x => x.type === 'email' ? !okEmail(x.value.trim()) : !x.value.trim())
        if (bad && msg) {
          msg.textContent = bad.type === 'email' ? 'Enter a valid work email.' : 'Please fill in: ' + (bad.dataset.name || bad.name) + '.'
          msg.className = 'msg err'; bad.focus(); return
        }
        if (msg) { msg.className = 'msg'; msg.textContent = 'Thanks. This is a website preview, so the form is not connected yet and nothing was sent.' }
      })
      f.addEventListener('input', () => { if (msg) msg.textContent = '' })
    })

    // ── Blog chip filter ───────────────────────────────────────────────────
    const chips = [...document.querySelectorAll<HTMLElement>('.chip')]
    const posts = [...document.querySelectorAll<HTMLElement>('#posts .post')]
    const empty = document.getElementById('empty')
    chips.forEach(c => c.addEventListener('click', () => {
      chips.forEach(x => x.classList.toggle('on', x === c))
      const f = (c as HTMLElement).dataset.f
      let n = 0
      posts.forEach(p => {
        const show = f === 'All' || p.dataset.cat === f
        ;(p as HTMLElement).style.display = show ? '' : 'none'
        if (show) n++
      })
      if (empty) empty.hidden = n > 0
    }))

    // ── Homepage 4-step flow ───────────────────────────────────────────────
    const fl = document.getElementById('flow')
    if (fl) {
      const setStep = (i: number) => {
        fl.dataset.step = String(i)
        fl.querySelectorAll<HTMLElement>('[data-i]').forEach(e => e.classList.toggle('on', +e.dataset.i! === i))
        fl.querySelectorAll<HTMLElement>('.fside li').forEach(e => e.classList.toggle('on', e.dataset.s !== '' && +e.dataset.s! === i))
      }
      const updFlow = () => {
        const r = fl.getBoundingClientRect(), t = r.height - window.innerHeight
        const p = t > 0 ? Math.min(1, Math.max(0, -r.top / t)) : 0
        fl.style.setProperty('--fp', p.toFixed(3))
        setStep(Math.min(3, Math.floor(p * 4)))
      }
      window.addEventListener('scroll', updFlow, { passive: true })
      window.addEventListener('resize', updFlow)
      updFlow()
      fl.querySelectorAll<HTMLElement>('.fsteps li').forEach(li => li.addEventListener('click', () => {
        if (window.innerWidth < 900) return
        const r = fl.getBoundingClientRect(), t = r.height - window.innerHeight
        window.scrollTo({ top: window.scrollY + r.top + t * (+li.dataset.i! + .5) / 4, behavior: 'smooth' })
      }))
    }

    // ── Hero typewriter ────────────────────────────────────────────────────
    const t = document.querySelector<HTMLElement>('.htype [data-type]')
    let typeTimer: ReturnType<typeof setTimeout> | null = null
    if (t && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const full = (t as HTMLElement).dataset.type!
      let i = 0; t.textContent = ''
      const box = t.closest('.happ'); box?.classList.add('typing')
      const step = () => {
        t.textContent = full.slice(0, ++i)
        if (i < full.length) typeTimer = setTimeout(step, 38)
        else box?.classList.remove('typing')
      }
      typeTimer = setTimeout(step, 700)
    }

    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      if (runTimer) clearTimeout(runTimer)
      if (typeTimer) clearTimeout(typeTimer)
    }
  }, [])

  return null
}
