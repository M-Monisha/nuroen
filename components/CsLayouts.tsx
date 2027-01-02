'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, type LucideIcon } from 'lucide-react'
import BulletText from '@/components/BulletText'
import { EdBand, EdEyebrow, pickEdIcon, type EdIconName, type EdItem, type EdTone } from '@/components/EditorialSections'
import MobileSnapStrip from '@/components/MobileSnapStrip'

/* ── Shared lightweight reveal hook (never hides content if JS is slow) ─── */
function useCsReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.04, rootMargin: '60px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return { ref, visible }
}

function useCsRailProgress(ref: React.RefObject<HTMLElement | null>, count: number) {
  const [p, setP] = useState(1)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const update = () => {
      raf = 0
      if (reduce) {
        setP(1)
        el.style.setProperty('--cs-p', '1')
        return
      }
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.85
      const span = window.innerWidth <= 640 ? Math.max(160, r.height) : vh * 0.52
      const val = Math.min(1, Math.max(0, (start - r.top) / span))
      setP(val)
      el.style.setProperty('--cs-p', val.toFixed(4))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ref, count])

  return p
}

/* ── 1. Asymmetric Bento Box Grid (supports both static items & linked overview cards) ── */
export interface CsLinkItem extends EdItem {
  href?: string
  ctaLabel?: string
  lucide?: LucideIcon
}

export function CsBentoBox({
  eyebrow,
  heading,
  subtitle,
  items,
  tone = 'cream',
  id,
  icon,
  layout = 'featured',
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  items: CsLinkItem[]
  tone?: EdTone
  id?: string
  icon?: EdIconName
  layout?: 'featured' | 'asymmetric-6'
}) {
  const { ref, visible } = useCsReveal()

  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-bento-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-head-sub">{subtitle}</p>}
          </div>
        </div>

        <div className={`cs-bento-grid cs-bento-${layout}`}>
          {items.map((item, idx) => {
            const isHero = idx === 0 && layout === 'featured'
            const isWide = layout === 'asymmetric-6' && (idx === 0 || idx === 3)
            const cls = `cs-box${isHero ? ' is-hero' : ''}${isWide ? ' is-wide' : ''}${layout === 'featured' && idx === 3 ? ' is-span' : ''}`
            const body = (
              <>
                <div className="cs-box-top">
                  <span className="cs-box-idx">0{idx + 1}</span>
                  {item.eyebrow && <span className="cs-box-tag">{item.eyebrow}</span>}
                </div>
                <h3 className="cs-box-title">{item.title}</h3>
                <div className="cs-box-body">
                  <BulletText text={item.body} />
                </div>
                {item.href && (
                  <span className="cs-box-link">
                    <span>{item.ctaLabel ?? 'Explore'}</span>
                    <ArrowRight size={14} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                )}
              </>
            )
            return item.href ? (
              <Link
                key={`${item.title}-${idx}`}
                href={item.href}
                className={`${cls} is-link`}
                style={{ transitionDelay: `${idx * 45}ms` }}
              >
                {body}
              </Link>
            ) : (
              <article
                key={`${item.title}-${idx}`}
                className={cls}
                style={{ transitionDelay: `${idx * 45}ms` }}
              >
                {body}
              </article>
            )
          })}
        </div>
      </div>
    </EdBand>
  )
}

/* ── 2. Flush Architectural 2×2 Quad Box Grid (zero gap, hairline crosshairs) ── */
export function CsQuadBox({
  eyebrow,
  heading,
  subtitle,
  items,
  tone = 'stone',
  id,
  icon,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  items: EdItem[]
  tone?: EdTone
  id?: string
  icon?: EdIconName
}) {
  const { ref, visible } = useCsReveal()
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-quad-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-head-sub">{subtitle}</p>}
          </div>
        </div>

        <div className="cs-quad-grid">
          {items.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="cs-quad-cell"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              <span className="cs-quad-num" aria-hidden="true">0{idx + 1}</span>
              <h3 className="cs-quad-title">{item.title}</h3>
              <div className="cs-quad-body">
                <BulletText text={item.body} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </EdBand>
  )
}

/* ── 3. Minimal Typography-Driven Editorial Ledger (zero boxes, Swiss rules) ── */
export function CsEditorialLedger({
  eyebrow,
  heading,
  subtitle,
  items,
  tone = 'cream',
  id,
  icon,
  callout,
  featureFirst = false,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  items: CsLinkItem[]
  tone?: EdTone
  id?: string
  icon?: EdIconName
  callout?: { title: string; body: string; href: string; ctaLabel: string }
  featureFirst?: boolean
}) {
  const { ref, visible } = useCsReveal()
  const featured = featureFirst && items.length >= 2 ? items[0] : null
  const listItems = featured ? items.slice(1) : items
  const indexOffset = featured ? 2 : 1

  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-ledger-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-head-sub">{subtitle}</p>}
          </div>
        </div>

        {featured && (
          featured.href ? (
            <Link href={featured.href} className="cs-ledger-featured is-link">
              <div className="cs-box-top">
                <span className="cs-box-idx">01</span>
                <span className="cs-box-tag">Primary service</span>
              </div>
              <div className="cs-ledger-feat-grid">
                <h3 className="cs-ledger-feat-title">{featured.title}</h3>
                <div className="cs-ledger-feat-body">
                  <BulletText text={featured.body} />
                  <span className="cs-box-link">
                    <span>{featured.ctaLabel ?? 'Explore service'}</span>
                    <ArrowRight size={14} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ) : (
            <article className="cs-ledger-featured">
              <div className="cs-box-top">
                <span className="cs-box-idx">01</span>
                <span className="cs-box-tag">Featured focus</span>
              </div>
              <div className="cs-ledger-feat-grid">
                <h3 className="cs-ledger-feat-title">{featured.title}</h3>
                <div className="cs-ledger-feat-body">
                  <BulletText text={featured.body} />
                </div>
              </div>
            </article>
          )
        )}

        <ol className="cs-ledger-list">
          {listItems.map((item, idx) => {
            const num = idx + indexOffset
            const inner = (
              <>
                <span className="cs-ledger-num">0{num}</span>
                <div className="cs-ledger-head">
                  {item.eyebrow && <span className="cs-ledger-eye">{item.eyebrow}</span>}
                  <h3 className="cs-ledger-title">{item.title}</h3>
                </div>
                <div className="cs-ledger-body">
                  <BulletText text={item.body} />
                </div>
                {item.href && (
                  <span className="cs-ledger-arrow" aria-hidden="true">
                    <ArrowRight size={17} strokeWidth={1.7} />
                  </span>
                )}
              </>
            )
            return (
              <li
                key={`${item.title}-${idx}`}
                className={`cs-ledger-row${item.href ? ' has-link' : ''}`}
                style={{ transitionDelay: `${idx * 45}ms` }}
              >
                {item.href ? (
                  <Link href={item.href} className="cs-ledger-link">
                    {inner}
                  </Link>
                ) : (
                  <div className="cs-ledger-static">{inner}</div>
                )}
              </li>
            )
          })}
        </ol>

        {callout && (
          <div className="cs-ledger-callout">
            <div className="cs-ledger-callout-copy">
              <strong>{callout.title}</strong>
              <p>{callout.body}</p>
            </div>
            <Link href={callout.href} className="btn cs-callout-btn">
              {callout.ctaLabel}
              <ArrowRight size={15} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </EdBand>
  )
}

/* ── 4. Featured Split Monolith (dark box 01 + stacked supporting boxes / mobile accordion) ── */
export function CsFeaturedSplit({
  eyebrow,
  heading,
  subtitle,
  items,
  tone = 'cream',
  id,
  icon,
  showIndexBar = false,
  featureLabel = 'Featured focus',
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  items: EdItem[]
  tone?: EdTone
  id?: string
  icon?: EdIconName
  showIndexBar?: boolean
  featureLabel?: string
}) {
  const { ref, visible } = useCsReveal()
  const [openIdx, setOpenIdx] = useState(0)
  const first = items[0]
  const rest = items.slice(1)

  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-fsplit-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-head-sub">{subtitle}</p>}
          </div>
        </div>

        {showIndexBar && (
          <div className="cs-idx-bar" aria-label="Quick stage index">
            {items.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                className={`cs-idx-pill${openIdx === idx ? ' is-active' : ''}`}
                onClick={() => setOpenIdx(idx)}
              >
                <span>0{idx + 1}</span>
                <small>{item.title}</small>
              </button>
            ))}
          </div>
        )}

        {/* Desktop & Tablet Split-Screen Box Composition */}
        <div className="cs-fsplit-grid">
          {first && (
            <article className="cs-fsplit-hero">
              <div className="cs-box-top">
                <span className="cs-box-idx">01</span>
                <span className="cs-box-tag">{featureLabel}</span>
              </div>
              <h3 className="cs-fsplit-hero-title">{first.title}</h3>
              <div className="cs-fsplit-hero-body">
                <BulletText text={first.body} />
              </div>
              <span className="cs-fsplit-rule" aria-hidden="true" />
            </article>
          )}
          <div className="cs-fsplit-stack">
            {rest.map((item, idx) => (
              <article
                key={`${item.title}-${idx}`}
                className="cs-fsplit-item"
                style={{ transitionDelay: `${(idx + 1) * 55}ms` }}
              >
                <span className="cs-box-idx">0{idx + 2}</span>
                <div>
                  <h3 className="cs-fsplit-item-title">{item.title}</h3>
                  <div className="cs-fsplit-item-body">
                    <BulletText text={item.body} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile Compact Accordion (eliminates card wall while preserving 100% copy) */}
        <div className="cs-fsplit-mobile">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={`${item.title}-${idx}`}
                className={`cs-facc-item${isOpen ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="cs-facc-btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span className="cs-acc-num">0{idx + 1}</span>
                  <span className="cs-acc-title">{item.title}</span>
                  <ChevronDown className="cs-acc-chev" size={17} strokeWidth={1.8} aria-hidden="true" />
                </button>
                <div className="cs-facc-panel">
                  <div className="cs-facc-inner">
                    <div className="ed-cell-body">
                      <BulletText text={item.body} />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </EdBand>
  )
}

/* ── 5. Sharp Horizontal Connected Process Strip (square badges + live rail) ── */
export function CsProcessStrip({
  eyebrow,
  heading,
  subtitle,
  steps,
  note,
  tone = 'dark',
  id,
  icon,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  steps: { title: string; body?: string; eyebrow?: string }[]
  note?: string
  tone?: EdTone
  id?: string
  icon?: EdIconName
}) {
  const { ref, visible } = useCsReveal()
  const stripRef = useRef<HTMLOListElement>(null)
  const progress = useCsRailProgress(stripRef, steps.length)
  const cols = steps.length <= 4 ? steps.length : steps.length === 5 ? 5 : 3

  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-proc-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-head-sub">{subtitle}</p>}
          </div>
        </div>

        <ol ref={stripRef} className={`cs-proc-grid cs-proc-cols-${cols}`}>
          {steps.map((step, idx) => {
            const thresh = steps.length <= 1 ? 0 : idx / Math.max(1, steps.length - 0.35)
            const reached = progress >= thresh - 0.04
            return (
              <li
                key={`${step.title}-${idx}`}
                className={`cs-proc-step${reached ? ' is-reached' : ''}`}
                style={{ transitionDelay: `${idx * 45}ms` }}
              >
                <span className="cs-proc-badge">0{idx + 1}</span>
                <div className="cs-proc-copy">
                  {step.eyebrow && <span className="cs-box-tag">{step.eyebrow}</span>}
                  <h3 className="cs-proc-title">{step.title}</h3>
                  {step.body && (
                    <div className="cs-proc-body">
                      <BulletText text={step.body} />
                    </div>
                  )}
                </div>
              </li>
            )
          })}
        </ol>

        {note && (
          <div className="cs-proc-note">
            <span className="cs-proc-note-bar" aria-hidden="true" />
            <p>{note}</p>
          </div>
        )}
      </div>
    </EdBand>
  )
}

/* ── 6. Alternating Split-Screen Monolith Rows (ideal for dual industry workflows) ── */
export function CsAlternatingSplits({
  eyebrow,
  heading,
  items,
  tone = 'cream',
  id,
}: {
  eyebrow: string
  heading: string
  items: { id?: string; title: string; points: string[]; label?: string }[]
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useCsReveal()
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-alt-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon="layers" />
          <h2 className="ed-h2">{heading}</h2>
        </div>

        <div className="cs-alt-list">
          {items.map((item, idx) => (
            <article
              key={item.title}
              id={item.id}
              className={`cs-alt-row${idx % 2 === 1 ? ' is-flip' : ''}`}
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <div className="cs-alt-monolith" aria-hidden="true">
                <span className="cs-alt-mono-num">0{idx + 1}</span>
                <span className="cs-alt-mono-label">{item.label ?? 'Core workflow'}</span>
                <strong className="cs-alt-mono-title">{item.title}</strong>
              </div>
              <div className="cs-alt-content">
                <h3 className="cs-alt-heading">{item.title}</h3>
                <ol className="cs-alt-points">
                  {item.points.map((pt, pi) => (
                    <li key={pi}>
                      <span>0{pi + 1}</span>
                      <p>{pt}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}
        </div>
      </div>
    </EdBand>
  )
}

/* ── 7. Differentiated 3-Tone Stepped Rectangular Panels (Advisory / Co-build / Delivered) ── */
export function CsSteppedModels({
  eyebrow,
  heading,
  subtitle,
  items,
  tone = 'cream',
  id,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  items: CsLinkItem[]
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useCsReveal()
  const panels = items.map((item, idx) => {
    const tierCls = idx === 0 ? 'is-light' : idx === 1 ? 'is-stone' : 'is-dark'
    const content = (
      <>
        <div className="cs-box-top">
          <span className="cs-box-tag">{item.eyebrow ?? `Model 0${idx + 1}`}</span>
          <span className="cs-box-idx">0{idx + 1}</span>
        </div>
        <h3 className="cs-stepped-title">{item.title}</h3>
        <div className="cs-stepped-body">
          <BulletText text={item.body} />
        </div>
        {item.href && (
          <span className="cs-box-link">
            <span>{item.ctaLabel ?? 'Compare models'}</span>
            <ArrowRight size={14} strokeWidth={1.9} aria-hidden="true" />
          </span>
        )}
      </>
    )
    return item.href ? (
      <Link
        key={`${item.title}-${idx}`}
        href={item.href}
        className={`cs-stepped-panel ${tierCls} is-link`}
        style={{ transitionDelay: `${idx * 65}ms` }}
      >
        {content}
      </Link>
    ) : (
      <article
        key={`${item.title}-${idx}`}
        className={`cs-stepped-panel ${tierCls}`}
        style={{ transitionDelay: `${idx * 65}ms` }}
      >
        {content}
      </article>
    )
  })

  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-stepped-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon="compass" />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-head-sub">{subtitle}</p>}
          </div>
        </div>

        <MobileSnapStrip className="cs-stepped-grid" count={items.length} label={heading}>
          {panels}
        </MobileSnapStrip>
      </div>
    </EdBand>
  )
}

/* ── 8. Minimal Typography-Driven Editorial Statement Band (zero boxes) ── */
export function CsStatementBand({
  eyebrow,
  heading,
  paragraphs,
  tone = 'stone',
  id,
}: {
  eyebrow: string
  heading: string
  paragraphs: string[]
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useCsReveal()
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-manifesto${visible ? ' is-visible' : ''}`}>
        <EdEyebrow label={eyebrow} icon="sparkles" />
        <h2 className="cs-manifesto-h">{heading}</h2>
        <div className="cs-manifesto-cols">
          {paragraphs.map((p, i) => (
            <div key={i} className="cs-manifesto-p">
              <BulletText text={p} />
            </div>
          ))}
        </div>
      </div>
    </EdBand>
  )
}

/* ── 9. Phase-Grouped Process Timeline (breaks long 6-7 step runs) ──────── */
export interface CsPhase {
  label: string
  steps: { title: string; body?: string }[]
}

export function CsPhasedProcess({
  eyebrow,
  heading,
  subtitle,
  phases,
  note,
  tone = 'dark',
  id,
  icon,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  phases: CsPhase[]
  note?: string
  tone?: EdTone
  id?: string
  icon?: EdIconName
}) {
  const { ref, visible } = useCsReveal()
  let counter = 0
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-phased-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon={icon ?? pickEdIcon(heading)} />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-head-sub">{subtitle}</p>}
          </div>
        </div>

        <div className="cs-phases-grid">
          {phases.map((phase, pi) => (
            <section key={phase.label} className="cs-phase-col" aria-label={phase.label}>
              <header className="cs-phase-head">
                <span className="cs-phase-idx">Phase 0{pi + 1}</span>
                <h3>{phase.label}</h3>
              </header>
              <ol className="cs-phase-steps">
                {phase.steps.map(st => {
                  counter += 1
                  return (
                    <li key={`${st.title}-${counter}`} className="cs-phase-step">
                      <span className="cs-phase-num">0{counter}</span>
                      <div>
                        <h4>{st.title}</h4>
                        {st.body && <p>{st.body}</p>}
                      </div>
                    </li>
                  )
                })}
              </ol>
            </section>
          ))}
        </div>

        {note && (
          <div className="cs-proc-note">
            <span className="cs-proc-note-bar" aria-hidden="true" />
            <p>{note}</p>
          </div>
        )}
      </div>
    </EdBand>
  )
}

/* ── 10. Four-Stage Value-Chain Path (Supply Chain & Procurement) ───────── */
export function CsValueChain({
  eyebrow,
  heading,
  subtitle,
  stages,
  items,
  tone = 'cream',
  id,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  stages: string[]
  items: EdItem[]
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useCsReveal()
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-vc-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon="truck" />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-head-sub">{subtitle}</p>}
          </div>
        </div>

        <ol className="cs-vc-track">
          {items.map((item, idx) => (
            <li key={item.title} className="cs-vc-node">
              <div className="cs-vc-top">
                <span className="cs-vc-pill">{stages[idx] ?? `Stage 0${idx + 1}`}</span>
                <span className="cs-vc-num">0{idx + 1}</span>
              </div>
              <h3 className="cs-vc-title">{item.title}</h3>
              <div className="cs-vc-body">
                <BulletText text={item.body} />
              </div>
              {idx < items.length - 1 && (
                <span className="cs-vc-arrow" aria-hidden="true">→</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </EdBand>
  )
}

/* ── 11. Paired Readiness + Rollout Lanes (Deployment & Rollout) ────────── */
export function CsPairedLanes({
  eyebrow,
  heading,
  leftTitle,
  leftItems,
  rightTitle,
  rightSteps,
  note,
  tone = 'cream',
  id,
}: {
  eyebrow: string
  heading: string
  leftTitle: string
  leftItems: EdItem[]
  rightTitle: string
  rightSteps: { title: string; body?: string }[]
  note?: string
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useCsReveal()
  const [tab, setTab] = useState<'left' | 'right'>('left')
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-paired-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon="rocket" />
          <h2 className="ed-h2">{heading}</h2>
        </div>

        <div className="cs-tabs cs-paired-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'left'}
            className={`cs-tab${tab === 'left' ? ' is-active' : ''}`}
            onClick={() => setTab('left')}
          >
            Readiness checks
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'right'}
            className={`cs-tab${tab === 'right' ? ' is-active' : ''}`}
            onClick={() => setTab('right')}
          >
            Staged rollout
          </button>
        </div>

        <div className="cs-paired-grid">
          <div className={`cs-paired-lane is-light${tab === 'left' ? ' is-tab-active' : ''}`}>
            <h3 className="cs-lane-title">{leftTitle}</h3>
            <ul className="cs-lane-list">
              {leftItems.map((it, i) => (
                <li key={it.title}>
                  <span>0{i + 1}</span>
                  <div>
                    <strong>{it.title}</strong>
                    <BulletText text={it.body} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={`cs-paired-lane is-dark${tab === 'right' ? ' is-tab-active' : ''}`}>
            <h3 className="cs-lane-title">{rightTitle}</h3>
            <ol className="cs-lane-steps">
              {rightSteps.map((st, i) => (
                <li key={st.title}>
                  <span>0{i + 1}</span>
                  <div>
                    <strong>{st.title}</strong>
                    {st.body && <p>{st.body}</p>}
                  </div>
                </li>
              ))}
            </ol>
            {note && <p className="cs-lane-note">{note}</p>}
          </div>
        </div>
      </div>
    </EdBand>
  )
}

/* ── 12. Contrasting Checklist Panel (Exception Handling / Context Controls) ── */
export function CsChecklistPanel({
  eyebrow,
  heading,
  items,
  tone = 'stone',
  id,
  icon = 'shield',
}: {
  eyebrow: string
  heading: string
  items: string[]
  tone?: EdTone
  id?: string
  icon?: EdIconName
}) {
  const { ref, visible } = useCsReveal()
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const rows = [...list.querySelectorAll<HTMLLIElement>('.cs-chk-item')]
    if (!rows.length) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
    const smooth = (t: number) => t * t * (3 - 2 * t)
    const setRow = (li: HTMLLIElement, p: number) => {
      const fill = smooth(clamp01(p / 0.48))
      const draw = smooth(clamp01((p - 0.16) / 0.72))
      const scale = 0.92 + 0.08 * fill
      li.style.setProperty('--chk-p', p.toFixed(4))
      li.style.setProperty('--chk-fill', fill.toFixed(4))
      li.style.setProperty('--chk-draw', draw.toFixed(4))
      li.style.setProperty('--chk-scale', scale.toFixed(4))
      li.classList.toggle('is-checked', p >= 0.85)
    }

    if (reduce) {
      rows.forEach(li => setRow(li, 1))
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      // Sequential scroll-synced window: each box fills and draws its tick as you scroll past it
      const startY = vh * 0.86
      const span = Math.max(110, vh * 0.30)
      rows.forEach((li, i) => {
        const r = li.getBoundingClientRect()
        const centerY = r.top + r.height * 0.45
        const stagger = i * Math.min(44, vh * 0.048)
        const p = clamp01((startY - stagger - centerY) / span)
        setRow(li, p)
      })
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [items.length])

  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-chk-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-chk-box">
          <div className="cs-chk-head">
            <EdEyebrow label={eyebrow} icon={icon} />
            <h2 className="ed-h2">{heading}</h2>
          </div>
          <ul ref={listRef} className="cs-chk-list">
            {items.map((item, i) => (
              <li key={i} className="cs-chk-item">
                <span className="cs-chk-mark" aria-hidden="true">
                  <span className="cs-chk-fill" />
                  <svg className="cs-chk-svg" viewBox="0 0 16 16" fill="none">
                    <path
                      className="cs-chk-path"
                      d="M3.2 8.4L6.5 11.6L12.8 4.8"
                      pathLength={1}
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="cs-chk-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </EdBand>
  )
}

/* ── 13. Connected Two-Lifecycle Flow (Manufacturing: Material → Quality) ─ */
export function CsConnectedPair({
  eyebrow,
  heading,
  left,
  right,
  bridgeLabel = 'Connected flow',
  tone = 'cream',
  id,
}: {
  eyebrow: string
  heading: string
  left: { id?: string; title: string; points: string[] }
  right: { id?: string; title: string; points: string[] }
  bridgeLabel?: string
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useCsReveal()
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-cpair-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon="layers" />
          <h2 className="ed-h2">{heading}</h2>
        </div>

        <div className="cs-cpair-grid">
          <article id={left.id} className="cs-cpair-card is-light">
            <span className="cs-box-tag">Stage A · Material</span>
            <h3>{left.title}</h3>
            <ul>
              {left.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </article>

          <div className="cs-cpair-bridge" aria-hidden="true">
            <span className="cs-cpair-line" />
            <span className="cs-cpair-badge">{bridgeLabel} →</span>
            <span className="cs-cpair-line" />
          </div>

          <article id={right.id} className="cs-cpair-card is-dark">
            <span className="cs-box-tag">Stage B · Quality</span>
            <h3>{right.title}</h3>
            <ul>
              {right.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </EdBand>
  )
}

/* ── 14. Switchable Side-by-Side Comparison Panels (Insurance Mobile Tabs) ─ */
export function CsSwitchCompare({
  eyebrow,
  heading,
  columns,
  tone = 'cream',
  id,
  summaryBadge,
}: {
  eyebrow: string
  heading: string
  columns: { id?: string; title: string; points: string[]; tag?: string }[]
  tone?: EdTone
  id?: string
  summaryBadge?: string
}) {
  const { ref, visible } = useCsReveal()
  const [active, setActive] = useState(0)
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-scmp-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon="layers" />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {summaryBadge && <span className="cs-summary-badge">{summaryBadge}</span>}
          </div>
        </div>

        <div className="cs-tabs cs-scmp-tabs" role="tablist">
          {columns.map((c, i) => (
            <button
              key={c.title}
              type="button"
              role="tab"
              aria-selected={active === i}
              className={`cs-tab${active === i ? ' is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="cs-scmp-grid">
          {columns.map((c, i) => (
            <article
              key={c.title}
              id={c.id}
              className={`cs-scmp-col${i === 1 ? ' is-tint' : ''}${active === i ? ' is-tab-active' : ''}`}
            >
              <div className="cs-box-top">
                <span className="cs-box-tag">{c.tag ?? `Workflow 0${i + 1}`}</span>
                <span className="cs-box-idx">0{i + 1}</span>
              </div>
              <h3>{c.title}</h3>
              <ol className="cs-scmp-pts">
                {c.points.map((pt, pi) => (
                  <li key={pi}>
                    <span>0{pi + 1}</span>
                    <p>{pt}</p>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </EdBand>
  )
}

/* ── 15. Compact 3-Column Alignment Comparison Matrix (Engagement Models) ── */
export function CsCompactMatrix({
  eyebrow,
  heading,
  subtitle,
  headers,
  rows,
  tone = 'stone',
  id,
}: {
  eyebrow: string
  heading: string
  subtitle?: string
  headers: string[]
  rows: string[][]
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useCsReveal()
  const modelCols = headers.slice(1)
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-cmat-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon="layers" />
          <div className="cs-head-split">
            <h2 className="ed-h2">{heading}</h2>
            {subtitle && <p className="ed-head-sub">{subtitle}</p>}
          </div>
        </div>

        <div className="cs-cmat-table">
          <div className="cs-cmat-hdr">
            <span>{headers[0]}</span>
            {modelCols.map(h => <span key={h}>{h}</span>)}
          </div>
          {rows.map(row => (
            <div key={row[0]} className="cs-cmat-row">
              <strong className="cs-cmat-dim">{row[0]}</strong>
              <div className="cs-cmat-vals">
                {row.slice(1).map((val, ci) => (
                  <div key={ci} className="cs-cmat-cell">
                    <span className="cs-cmat-lbl">{modelCols[ci]}</span>
                    <span className="cs-cmat-v">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </EdBand>
  )
}

/* ── 16. Choice Panel (Getting Started: Starting Points + Accelerators) ─── */
export function CsChoicePanel({
  eyebrow,
  heading,
  routes,
  noteHeading,
  notePoints,
  tone = 'stone',
  id,
}: {
  eyebrow: string
  heading: string
  routes: string[]
  noteHeading: string
  notePoints: string[]
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useCsReveal()
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-choice-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon="compass" />
          <h2 className="ed-h2">{heading}</h2>
        </div>

        <div className="cs-choice-grid">
          {routes.map((pt, i) => (
            <article key={i} className="cs-choice-box">
              <span className="cs-box-idx">Option 0{i + 1}</span>
              <p>{pt}</p>
            </article>
          ))}
        </div>

        <div className="cs-choice-note">
          <strong>{noteHeading}</strong>
          <ul>
            {notePoints.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </EdBand>
  )
}

/* ── 17. Grouped Capabilities Box (Featured 01 + Compact 3 Domains) ─────── */
export function CsFeaturedDomains({
  eyebrow,
  heading,
  items,
  domainLabels,
  tone = 'cream',
  id,
}: {
  eyebrow: string
  heading: string
  items: EdItem[]
  domainLabels?: string[]
  tone?: EdTone
  id?: string
}) {
  const { ref, visible } = useCsReveal()
  const [first, ...rest] = items
  return (
    <EdBand tone={tone} id={id}>
      <div ref={ref} className={`cs-fdom-root${visible ? ' is-visible' : ''}`}>
        <div className="cs-head">
          <EdEyebrow label={eyebrow} icon={pickEdIcon(heading)} />
          <h2 className="ed-h2">{heading}</h2>
        </div>

        <div className="cs-fdom-grid">
          {first && (
            <article className="cs-fdom-hero">
              <div className="cs-box-top">
                <span className="cs-box-idx">01</span>
                <span className="cs-box-tag">{domainLabels?.[0] ?? 'Featured capability'}</span>
              </div>
              <h3>{first.title}</h3>
              <div className="cs-fdom-body">
                <BulletText text={first.body} />
              </div>
            </article>
          )}
          <div className="cs-fdom-rest">
            {rest.map((item, idx) => (
              <article key={item.title} className="cs-fdom-item">
                <div className="cs-fdom-item-top">
                  <span className="cs-box-idx">0{idx + 2}</span>
                  {domainLabels?.[idx + 1] && (
                    <span className="cs-fdom-tag">{domainLabels[idx + 1]}</span>
                  )}
                </div>
                <h3>{item.title}</h3>
                <div className="cs-fdom-item-body">
                  <BulletText text={item.body} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </EdBand>
  )
}

/* ── 18. Diversified Page-Ending Composer (breaks repeated dark CTA slab) ─ */
export type CsEndVariant = 'compact-dark' | 'light-panel' | 'light-callout' | 'scorecard' | 'combined'

export function CsPageEnd({
  variant = 'compact-dark',
  eyebrow = 'Next Step',
  heading,
  copyBlocks,
  primaryLabel,
  secondaryLabel,
  secondaryHref,
  related,
  metrics,
  extraHeading,
  extraPoints,
  singlePrimary = false,
}: {
  variant?: CsEndVariant
  eyebrow?: string
  heading: string
  copyBlocks: string[]
  primaryLabel: string
  secondaryLabel?: string
  secondaryHref?: string
  related: { label: string; href: string }[]
  metrics?: string[]
  extraHeading?: string
  extraPoints?: string[]
  singlePrimary?: boolean
}) {
  const isLight = variant === 'light-panel' || variant === 'light-callout'
  const tone: EdTone = isLight ? 'cream' : 'dark'

  return (
    <EdBand tone={tone} className={`cs-end cs-end-${variant}`}>
      <div className="cs-end-wrap">
        <div className="cs-end-main">
          <EdEyebrow label={eyebrow} icon="sparkles" />
          <h2 className="cs-end-h">{heading}</h2>
          <div className="cs-end-copy">
            {copyBlocks.map((p, i) => (
              <BulletText key={i} text={p} />
            ))}
          </div>
          {extraHeading && extraPoints && extraPoints.length > 0 && (
            <div className="cs-end-extra">
              <h3>{extraHeading}</h3>
              <ul>
                {extraPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="cs-end-ctas">
            <Link className="btn solid cs-end-primary" href="/contact">
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                className={singlePrimary ? 'cs-end-text-link' : 'btn ghost cs-end-secondary'}
                href={secondaryHref}
              >
                {secondaryLabel}
                {singlePrimary && <ArrowRight size={14} strokeWidth={1.9} aria-hidden="true" />}
              </Link>
            )}
          </div>
        </div>

        {(metrics && metrics.length > 0) || related.length > 0 ? (
          <aside className="cs-end-side">
            {metrics && metrics.length > 0 && (
              <div className="cs-scorecard">
                <span className="cs-scorecard-lbl">Outcomes to measure</span>
                <ul className="cs-scorecard-grid">
                  {metrics.map((m, i) => (
                    <li key={i}>
                      <span>0{i + 1}</span>
                      <strong>{m}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {related.length > 0 && (
              <nav aria-label="Related pages" className="cs-end-rel-nav">
                <span className="cs-end-rel-lbl">Continue exploring</span>
                <ul className="cs-end-rel">
                  {related.map(r => (
                    <li key={r.label}>
                      <Link href={r.href}>
                        <span>{r.label}</span>
                        <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        ) : null}
      </div>
    </EdBand>
  )
}
