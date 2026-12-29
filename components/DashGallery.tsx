import Image from 'next/image'

const shots = [[2, 'Agent OS home dashboard'], [3, 'Describe an agent'], [1, 'Agent builder canvas'], [6, 'Set rules and limits'], [4, 'Action waiting for approval'], [7, 'Audit trail of a run'], [5, 'Ops Workbench unified view']] as const

export default function DashGallery() {
  return (
    <section className="dg"><div className="wrap dg-grid">
      {shots.map(([n, name]) => (
        <figure key={n}>
          <Image src={`/img/dash/${n}.png`} alt={name} width={2000} height={1250} sizes="(max-width: 800px) 100vw, 560px" />
          <figcaption>{name}</figcaption>
        </figure>
      ))}
    </div></section>
  )
}
