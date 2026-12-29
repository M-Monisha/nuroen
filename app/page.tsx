import DashStack from '@/components/DashStack'
import Link from 'next/link'
import Image from 'next/image'
import { find } from '@/components/ContentPage'

export const metadata = { title: 'What is Nuroen AI? | Nuroen' }
const art = ['/img/ind_itops.jpg', '/img/ind_bank.jpg', '/img/ind_insurance.jpg']

export default function Home() {
  const page = find('/')!
  const b = page.blocks as { h?: string; p?: string }[]
  return (
    <>
      <section className="h-hero"><div className="wrap">
        <h1>{page.head}</h1>
        <p className="h-sub">{b[0].p}</p>
        <div className="h-ctas">
          <Link className="btn solid" href="/contact">{page.cta[0]}</Link>
          <Link className="btn ghost" href="/platform">Explore Platform</Link>
        </div>
      </div></section>
      <DashStack />

      <section className="h-sec"><div className="wrap">
        <p className="h-lead">{b[1].p}</p>
        <h2>{b[2].h}</h2>
        <div className="h-three">
          {b.slice(3, 6).map((x, i) => {
            const [name, text] = x.p!.split(' — ')
            return (
              <Link key={name} href={`/${name.toLowerCase()}`}>
                <Image src={art[i]} alt="" width={1200} height={687} />
                <div><h3>{name}</h3><p>{text}</p><span>Explore {name}</span></div>
              </Link>
            )
          })}
        </div>
      </div></section>

      <section className="h-sec h-navy"><div className="wrap">
        <h2>{b[6].h}</h2>
        <ol className="h-steps">{b[7].p!.replace(/\.$/, '').split(' → ').map(s => <li key={s}><span>{s}</span></li>)}</ol>
        <p>{b[8].p}</p>
      </div></section>

      <section className="h-sec"><div className="wrap h-split">
        <Image src="/img/ind_healthcare.jpg" alt="" width={1200} height={687} />
        <div><h2>{b[9].h}</h2><p>{b[10].p}</p><Link className="btn solid" href="/contact">{page.cta[0]}</Link></div>
      </div></section>
    </>
  )
}
