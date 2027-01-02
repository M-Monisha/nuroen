'use client'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import Logo from '@/components/Logo'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import menu from '@/data/menu.json'

const CLOSE_DELAY_MS = 180

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const path = usePathname()

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }, [])

  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null)
      closeTimerRef.current = null
    }, CLOSE_DELAY_MS)
  }, [cancelClose])

  const openMenu = useCallback((title: string) => {
    cancelClose()
    setActiveMenu(title)
  }, [cancelClose])

  useEffect(() => {
    cancelClose()
    setOpen(false)
    setActiveMenu(null)
      ; (document.activeElement as HTMLElement | null)?.blur()
  }, [path, cancelClose])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelClose()
        setActiveMenu(null)
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      cancelClose()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [cancelClose])

  const groups = (m: (typeof menu)[number]) => m.groups.map(g => (
    <div className="nv-group" key={g.name}>
      {g.name && <span className="nv-name">{g.name}</span>}
      {g.links.map(l => (
        <Link key={l.label} href={l.href} className="nv-item" onClick={() => {
          cancelClose()
          setOpen(false)
          setActiveMenu(null)
        }}>
          <span>{l.label}{l.sub && <small>{l.sub}</small>}</span>
          {l.badge && <b className={`nv-badge ${l.badge.split(' ')[0]}`}>{l.badge}</b>}
        </Link>
      ))}
    </div>
  ))

  const overviewLink = (m: (typeof menu)[number]) => (
    <Link
      href={m.href}
      className="nv-overview-link"
      onClick={() => {
        cancelClose()
        setOpen(false)
        setActiveMenu(null)
      }}
    >
      <span>{m.title} overview</span>
      <span className="nv-overview-arrow" aria-hidden="true">→</span>
    </Link>
  )

  return (
    <header
      className="nv"
      onPointerEnter={e => {
        if (e.pointerType !== 'touch') cancelClose()
      }}
      onPointerLeave={e => {
        if (e.pointerType !== 'touch') scheduleClose()
      }}
    >
      <div className="wrap nv-top">
        <Logo tone="black" />
        <nav className="nv-row" aria-label="Main">
          {menu.map(m => {
            const isOpen = activeMenu === m.title
            return (
              <div
                className={`nv-dd${isOpen ? ' open' : ''}`}
                key={m.title}
                onPointerEnter={e => {
                  if (e.pointerType !== 'touch') openMenu(m.title)
                }}
                onFocus={() => openMenu(m.title)}
                onBlur={e => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    cancelClose()
                    setActiveMenu(null)
                  }
                }}
              >
                <Link
                  className="nv-head"
                  href={m.href}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                >
                  {m.title}
                </Link>
                <div
                  className="nv-panel"
                  onPointerEnter={e => {
                    if (e.pointerType !== 'touch') openMenu(m.title)
                  }}
                >
                  <div className="wrap nv-cols">{groups(m)}</div>
                  {(m.title === 'Solutions' || m.title === 'Consulting') && (
                    <div className="wrap nv-panel-foot">{overviewLink(m)}</div>
                  )}
                </div>
              </div>
            )
          })}
          <Link
            className="nv-head"
            href="/pricing"
            onPointerEnter={e => {
              if (e.pointerType !== 'touch') scheduleClose()
            }}
          >
            Pricing
          </Link>
        </nav>
        <Link
          className="nv-cta"
          href="/contact"
          onPointerEnter={e => {
            if (e.pointerType !== 'touch') scheduleClose()
          }}
        >
          Book a workflow demo
        </Link>
        <button
          className="nv-burger"
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} strokeWidth={1.8} aria-hidden="true" /> : <Menu size={22} strokeWidth={1.8} aria-hidden="true" />}
        </button>
      </div>
      {open && (
        <nav className="nv-mobile" aria-label="Mobile">
          {menu.map(m => (
            <details key={m.title}>
              <summary>{m.title}</summary>
              {(m.title === 'Solutions' || m.title === 'Consulting' || m.title === 'Platform') && overviewLink(m)}
              {groups(m)}
            </details>
          ))}
          <Link className="nv-item" href="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
          <Link className="btn solid" href="/contact" onClick={() => setOpen(false)}>Book a workflow demo</Link>
        </nav>
      )}
    </header>
  )
}
