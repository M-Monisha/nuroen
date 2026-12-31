import DashStack from '@/components/DashStack'
import HeroSignature from '@/components/HeroSignature'
import BulletText from '@/components/BulletText'
import ProcessFlow from '@/components/ProcessFlow'
import Link from 'next/link'
import Image from 'next/image'
import { find } from '@/components/ContentPage'

export const metadata = { title: 'What is Nuroen AI? | Nuroen' }
const art = ['/img/ind_itops.jpg', '/img/ind_bank.jpg', '/img/ind_insurance.jpg']

const pillarPoints: Record<string, string[]> = {
  Platform: [
    'The technology foundation',
    'Nuroen Agent OS and associated capabilities',
    'Build, orchestrate, govern, deploy and operate intelligent systems',
    'Run on your enterprise’s terms',
  ],
  Solutions: [
    'The business and domain layer',
    'Industry and cross-industry solution architectures',
    'Translate platform capabilities into complete business lifecycles',
    'Covers lending, insurance, service delivery, manufacturing and supply chains',
  ],
  Consulting: [
    'The engagement and delivery layer',
    'Assess challenges and design the right architecture',
    'Connect systems and validate critical workflows',
    'Prepare tailored solutions for deployment',
  ],
}

export default function Home() {
  const page = find('/')!
  const b = page.blocks as { h?: string; p?: string }[]
  return (
    <>
      <section className="h-hero">
        <div className="wrap">
          <HeroSignature title="Nuroen AI" />
          <p className="h-sub">{b[0].p} {b[1].p}</p>
          <div className="h-ctas">
            <Link className="btn solid" href="/contact">{page.cta[0]}</Link>
            <Link className="btn ghost" href="/platform">Explore Platform</Link>
          </div>
        </div></section>
      <DashStack />

      <section className="h-sec"><div className="wrap">
        <h2>{b[2].h}</h2>
        <div className="h-three">
          {b.slice(3, 6).map((x, i) => {
            const [name, text] = x.p!.split(' — ')
            return (
              <Link key={name} href={`/${name.toLowerCase()}`}>
                <Image src={art[i]} alt="" width={1200} height={687} />
                <div className="h-three-body">
                  <h3>{name}</h3>
                  <BulletText text={text} forcePoints={pillarPoints[name]} />
                  <span>Explore {name}</span>
                </div>
              </Link>
            )
          })}
        </div>
      </div></section>

      <ProcessFlow
        heading={b[6].h!}
        steps={b[7].p!.replace(/\.$/, '').split(' → ')}
        note={b[8].p!}
      />

      <section className="h-sec"><div className="wrap h-split">
        <Image src="/img/ind_healthcare.jpg" alt="" width={1200} height={687} />
        <div>
          <h2>{b[9].h}</h2>
          <BulletText text={b[10].p} className="pt-split" />
          <Link className="btn solid" href="/contact">{page.cta[0]}</Link>
        </div>
      </div></section>
    </>
  )
}
