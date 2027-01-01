import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export interface HeroSignatureProps {
  title: string
  eyebrow?: string
  backHref?: string
  backLabel?: string
}

export default function HeroSignature({
  title,
  eyebrow,
  backHref,
  backLabel = 'Back',
}: HeroSignatureProps) {
  return (
    <div className="hs-sig">
      {eyebrow && <p className="lbl hs-eyebrow">{eyebrow}</p>}
      {backHref && (
        <>
          <Link href={backHref} className="hs-sig-back" aria-label={backLabel}>
            <ArrowLeft size={15} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <span className="hs-sig-sep" aria-hidden="true" />
        </>
      )}
      <h1 className="hs-sig-title">{title}</h1>
    </div>
  )
}
