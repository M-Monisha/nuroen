import Link from 'next/link'

interface Props {
  heading?: string
  body?: string
}

export default function CtaBand({
  heading = 'What can we build for your enterprise?',
  body = "Bring one workflow your team runs today. We'll show it running on Nuroen under your rules, with approvals and a full record.",
}: Props) {
  return (
    <section className="band dark cta-band">
      <div className="wrap">
        <div>
          <h2>{heading}</h2>
          <p className="lead" style={{marginTop:14}}>{body}</p>
        </div>
        <div className="ctas">
          <Link className="btn solid" href="/contact">Book a workflow demo</Link>
          <a className="btn ghost" style={{color:'#fff',borderColor:'#fff'}} href="https://www.nuroen.ai/signup?source=nuroen.com">Start free</a>
        </div>
      </div>
    </section>
  )
}
