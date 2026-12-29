import Image from 'next/image'
import Link from 'next/link'

export default function Logo({ tone }: { tone: 'black' | 'white' }) {
  return (
    <Link href="/" className="lg" aria-label="Nuroen home">
      <Image className="lg-mark" src={`/img/symbol_${tone}.png`} alt="" width={240} height={236} />
      <Image className="lg-word" src={`/img/wordmark_${tone}.png`} alt="Nuroen" width={800} height={137} />
    </Link>
  )
}
