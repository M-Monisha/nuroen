import { ImagesScrollingAnimation } from '@/components/ui/images-scrolling-animation'

const shots = [
  { title: 'Agent OS home dashboard', src: '/img/dash/2.png' },
  { title: 'Describe an agent', src: '/img/dash/3.png' },
  { title: 'Agent builder canvas', src: '/img/dash/1.png' },
  { title: 'Set rules and limits', src: '/img/dash/6.png' },
  { title: 'Action waiting for approval', src: '/img/dash/4.png' },
  { title: 'Audit trail of a run', src: '/img/dash/7.png' },
  { title: 'Ops Workbench unified view', src: '/img/dash/5.png' },
]

export default function DashGallery() {
  return (
    <section className="dg isa-section">
      <div className="wrap">
        <ImagesScrollingAnimation items={shots} />
      </div>
    </section>
  )
}
