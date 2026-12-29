import Link from 'next/link'
import { notFound } from 'next/navigation'
import pages from '@/data/content.json'

const norm = (s: string) => s.replace(/^Explore /, '').toLowerCase()
const overview: Record<string, string> = { solutions: '/solutions', platform: '/platform', consulting: '/consulting' }
const href = (name: string) => overview[norm(name)] ?? pages.find(p => norm(p.title).replace('nuroen ', '') === norm(name))?.url ?? '/contact'
export const find = (url: string) => pages.find(p => p.url === url)
export const params = (section: string) => pages.filter(p => p.url.startsWith(`/${section}/`)).map(p => ({ slug: p.url.split('/')[2] }))
const anchors: Record<string, string> = { 'Lending & credit': 'lending-credit', 'Cards & payments': 'cards-payments', Underwriting: 'underwriting', Claims: 'claims', 'Clinic operations': 'clinic-operations', 'Claims, TPA & revenue': 'claims-tpa-revenue', 'C-parts & replenishment': 'c-parts-replenishment', 'Lot traceability': 'lot-traceability' }

export default function ContentPage({ url }: { url: string }) {
  const page = find(url)
  if (!page) notFound()
  const [primary, secondary] = page.cta
  const blocks = page.blocks as { h?: string; p?: string; label?: string }[]
  const first = blocks.findIndex(b => b.h)
  const intro = blocks.slice(0, first)
  const sections: { h: string; items: typeof blocks }[] = []
  blocks.slice(first).forEach(b => b.h ? sections.push({ h: b.h, items: [] }) : sections.at(-1)!.items.push(b))
  const split = (b: (typeof blocks)[number]) => b.label ? b.p!.match(/^(.{1,60}?)(?::| —)\s(.*)$/) : null
  const plain = (x: (typeof sections)[number]) => x.items.filter(split).length < 2
  const last = sections.pop()!
  const rows: (typeof sections)[] = []
  sections.forEach(x => {
    const prev = rows.at(-1)
    if (prev && prev.length === 1 && plain(prev[0]) && plain(x)) prev.push(x)
    else rows.push([x])
  })
  const block = (x: typeof last) => (
    <div className="cp-block" key={x.h} id={anchors[x.h]}>
      <h2>{x.h}</h2>
      <div className={plain(x) ? 'cp-text' : 'cp-cards'}>
        {x.items.map((b, i) => { const m = split(b); return m ? <div key={i}><h3>{m[1]}</h3><p>{m[2]}</p></div> : <p key={i}>{b.p}</p> })}
      </div>
    </div>
  )
  return (
    <>
      <section className="phero"><div className="wrap">
        <p className="lbl">{page.title}</p>
        <h1 className="cp-h1">{page.head}</h1>
        {intro.map((b, i) => <p key={i} className="cp-intro">{b.p}</p>)}
        <div className="cp-ctas">
          <Link className="btn solid" href="/contact">{primary}</Link>
          {secondary && <Link className="btn ghost" href={href(secondary)}>{secondary}</Link>}
        </div>
      </div></section>
      {rows.map(row => (
        <section className="cp-sec" key={row[0].h}><div className={`wrap${row.length > 1 ? ' cp-pair' : ''}`}>{row.map(block)}</div></section>
      ))}
      <section className="cp-end"><div className="wrap"><div className="cp-box">
        {block(last)}
        <div className="cp-ctas">
          <Link className="btn solid" href="/contact">{primary}</Link>
          {secondary && <Link className="btn ghost" href={href(secondary)}>{secondary}</Link>}
        </div>
        <nav aria-label="Related pages"><ul className="cp-rel">{page.rel.map(r => <li key={r}><Link href={href(r)}>{r}</Link></li>)}</ul></nav>
      </div></div></section>
    </>
  )
}
