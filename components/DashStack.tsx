'use client'
import { CoverflowCarousel, type CoverflowSlide } from '@/components/ui/coverflow-carousel-variant-2'

const SLIDES: CoverflowSlide[] = [
  {
    src: '/img/dash/1.png',
    alt: 'Agent builder canvas',
    title: 'Agent builder canvas',
    subtitle: 'Visual workflow builder with approval gates',
  },
  {
    src: '/img/dash/2.png',
    alt: 'Agent OS home dashboard',
    title: 'Agent OS home dashboard',
    subtitle: 'Run status, approvals and governance overview',
  },
  {
    src: '/img/dash/3.png',
    alt: 'Describe an agent',
    title: 'Describe an agent',
    subtitle: 'Turn plain-English instructions into workflows',
  },
  {
    src: '/img/dash/4.png',
    alt: 'Action waiting for approval',
    title: 'Action waiting for approval',
    subtitle: 'Human-in-the-loop review before execution',
  },
  {
    src: '/img/dash/5.png',
    alt: 'Ops Workbench unified view',
    title: 'Ops Workbench unified view',
    subtitle: 'One operational view across connected systems',
  },
]

export default function DashStack() {
  return (
    <section className="ds-cf-section" aria-label="Product dashboards">
      <CoverflowCarousel
        slides={SLIDES}
        className="cf-dash"
        cardWidth="clamp(280px, 60cqw, 680px)"
        rotate={38}
        depth={0.5}
        perspective={3.2}
        gap={0.08}
        fade={0.18}
        showCaption
        showNavigation
        showPagination
        label="Nuroen product dashboards"
      />
    </section>
  )
}
