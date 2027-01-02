'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

export default function FooterAccordion({
  title,
  href,
  links,
}: {
  title: string
  href: string
  links: { label: string; href: string }[]
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`ft-col-group${open ? ' is-open' : ''}`}>
      {/* Desktop heading (unchanged) */}
      <Link className="ft-title ft-title-desktop" href={href}>
        {title}
      </Link>

      {/* Mobile disclosure trigger */}
      <button
        type="button"
        className="ft-acc-btn"
        aria-expanded={open}
        onClick={() => setOpen(v => !v)}
      >
        <span>{title}</span>
        <ChevronDown className="ft-acc-chev" size={16} strokeWidth={1.8} aria-hidden="true" />
      </button>

      <div className="ft-acc-panel">
        <div className="ft-acc-inner">
          <Link className="ft-overview-mob" href={href}>
            {title} overview <span aria-hidden="true">→</span>
          </Link>
          {links.map(l => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
