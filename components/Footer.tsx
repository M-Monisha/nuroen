import Logo from '@/components/Logo'
import Link from 'next/link'
import menu from '@/data/menu.json'

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-grid">
          <div>
            <Logo tone="white" />
            <p>Enterprise agentic AI: platform, industry solutions and consulting.</p>
            {['sales', 'contact', 'security'].map(e => <a key={e} href={`mailto:${e}@nuroen.ai`}>{e}@nuroen.ai</a>)}
          </div>
          {menu.map(m => (
            <div key={m.title}>
              <Link className="ft-title" href={m.href}>{m.title}</Link>
              {m.groups.flatMap(g => g.links).filter(l => l.href !== m.href || m.title === 'Resources').map(l => <Link key={l.label} href={l.href}>{l.label}</Link>)}
            </div>
          ))}
        </div>
        <div className="ft-legal">
          <Link href="/pricing">Pricing</Link>
          <a href="https://www.nuroen.com/privacy">Privacy</a>
          <a href="https://www.nuroen.com/terms">Terms</a>
          <a href="https://www.nuroen.com/refund-policy">Refund Policy</a>
          <span>© 2026 Atlasiops Technologies Private Limited. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}
