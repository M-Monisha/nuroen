'use client'

import { useEffect, useState } from 'react'

export interface TocItem {
  id: string
  num: string
  title: string
}

export default function LegalToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '')

  useEffect(() => {
    if (!items.length) return
    const ids = items.map(i => i.id)
    let raf = 0

    const update = () => {
      raf = 0
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24
      if (atBottom) {
        setActiveId(ids[ids.length - 1])
        return
      }

      const offset = 150
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= offset) current = id
        else break
      }
      setActiveId(current)
    }

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    window.addEventListener('hashchange', onScroll)
    return () => {
      if (raf) window.cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('hashchange', onScroll)
    }
  }, [items])

  return (
    <ol className="lgl-toc-list">
      {items.map(s => {
        const active = s.id === activeId
        return (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={active ? 'active' : undefined}
              aria-current={active ? 'true' : undefined}
              onClick={() => setActiveId(s.id)}
            >
              <span className="lgl-toc-num">{s.num}</span>
              <span>{s.title}</span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}
