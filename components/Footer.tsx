import Logo from '@/components/Logo'
import Link from 'next/link'
import menu from '@/data/menu.json'
import FooterAccordion from '@/components/FooterAccordion'

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div className="ft-brand-col">
            <Logo tone="white" />
            <p>Enterprise agentic AI: platform, industry solutions and consulting.</p>
            <div className="ft-mail-row">
              {['sales', 'contact', 'security'].map(e => <a key={e} href={`mailto:${e}@nuroen.ai`}>{e}@nuroen.ai</a>)}
            </div>
          </div>
          {menu.map(m => (
            <FooterAccordion
              key={m.title}
              title={m.title}
              href={m.href}
              links={m.groups
                .flatMap(g => g.links)
                .filter(l => l.href !== m.href || m.title === 'Resources')
                .map(l => ({ label: l.label, href: l.href }))}
            />
          ))}
        </div>
        <div className="ft-legal">
          <Link href="/pricing">Pricing</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/refund-policy">Refund Policy</Link>
          <span>© 2027 Atlasiops Technologies Private Limited. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
