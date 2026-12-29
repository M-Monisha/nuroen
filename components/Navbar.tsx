'use client'
import Link from 'next/link'
import Logo from '@/components/Logo'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import menu from '@/data/menu.json'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const path = usePathname()
  useEffect(() => {
    setOpen(false)
    setActiveMenu(null)
    ;(document.activeElement as HTMLElement | null)?.blur()
  }, [path])

  const groups = (m: (typeof menu)[number]) => m.groups.map(g => (
    <div className={`nv-group${g.links.length > 4 ? ' wide' : ''}`} key={g.name}>
      {g.name && <span className="nv-name">{g.name}</span>}
      {g.links.map(l => (
        <Link key={l.label} href={l.href} className="nv-item" onClick={() => {
          setOpen(false)
          setActiveMenu(null)
        }}>
          <span>{l.label}{l.sub && <small>{l.sub}</small>}</span>
          {l.badge && <b className={`nv-badge ${l.badge.split(' ')[0]}`}>{l.badge}</b>}
        </Link>
      ))}
    </div>
  ))

  return (
    <header className="nv">
      <div className="wrap nv-top">
        <Logo tone="black" />
        <nav className="nv-row" aria-label="Main">
          {menu.map(m => (
            <div
              className={`nv-dd${activeMenu === m.title ? ' open' : ''}`}
              key={m.title}
              onMouseEnter={() => setActiveMenu(m.title)}
              onMouseLeave={() => setActiveMenu(null)}
              onFocus={() => setActiveMenu(m.title)}
              onBlur={e => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActiveMenu(null)
              }}
            >
              <Link className="nv-head" href={m.href}>{m.title}</Link>
              <div className="nv-panel"><div className="wrap nv-cols">{groups(m)}</div></div>
            </div>
          ))}
          <Link className="nv-head" href="/pricing">Pricing</Link>
        </nav>
        <Link className="nv-cta" href="/contact">Book a workflow demo</Link>
        <button className="nv-burger" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      </div>
      {open && (
        <nav className="nv-mobile" aria-label="Mobile">
          {menu.map(m => <details key={m.title}><summary>{m.title}</summary>{groups(m)}</details>)}
          <Link className="nv-item" href="/pricing">Pricing</Link>
          <Link className="btn solid" href="/contact">Book a workflow demo</Link>
        </nav>
      )}
    </header>
  )
}
