"use client"

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { ReactLenis } from "lenis/react"
import { useRef } from "react"

export interface ScrollImageItem {
  title: string
  src: string
}

const defaultItems: ScrollImageItem[] = [
  { title: "Agent OS home dashboard", src: "/img/dash/2.png" },
  { title: "Describe an agent", src: "/img/dash/3.png" },
  { title: "Agent builder canvas", src: "/img/dash/1.png" },
  { title: "Set rules and limits", src: "/img/dash/6.png" },
  { title: "Action waiting for approval", src: "/img/dash/4.png" },
  { title: "Audit trail of a run", src: "/img/dash/7.png" },
  { title: "Ops Workbench unified view", src: "/img/dash/5.png" },
]

const StickyCard_001 = ({
  i,
  total,
  title,
  src,
  progress,
  range,
  targetScale,
  reducedMotion,
}: {
  i: number
  total: number
  title: string
  src: string
  progress: MotionValue<number>
  range: [number, number]
  targetScale: number
  reducedMotion: boolean
}) => {
  const scale = useTransform(progress, range, [1, targetScale])
  const stepNum = String(i + 1).padStart(2, "0")
  const totalNum = String(total).padStart(2, "0")

  return (
    <div
      className="isa-slot"
      style={{ zIndex: i + 1 }}
    >
      <motion.div
        className="isa-card"
        style={{
          scale: reducedMotion ? 1 : scale,
          top: `calc(88px + ${i * 14}px)`,
        }}
      >
        <div className="isa-card-head">
          <span className="isa-card-num">
            {stepNum} / {totalNum}
          </span>
          <span className="isa-card-title">{title}</span>
        </div>
        <div className="isa-card-media">
          <img src={src} alt={title} loading={i < 2 ? "eager" : "lazy"} />
        </div>
      </motion.div>
    </div>
  )
}

const ImagesScrollingAnimation = ({
  items = defaultItems,
}: {
  items?: ScrollImageItem[]
}) => {
  const container = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  })

  const lastTopOffset = items.length > 0 ? 88 + (items.length - 1) * 14 : 0

  const content = (
    <div
      ref={container}
      className="isa-container"
      style={{ paddingBottom: `${lastTopOffset + 32}px` }}
    >
      {items.map((item, i) => {
        const targetScale = Math.max(0.76, 1 - (items.length - i - 1) * 0.04)
        const start = items.length > 1 ? i / items.length : 0
        return (
          <StickyCard_001
            key={`${item.title}-${i}`}
            i={i}
            total={items.length}
            title={item.title}
            src={item.src}
            progress={scrollYProgress}
            range={[start, 1]}
            targetScale={targetScale}
            reducedMotion={prefersReduced}
          />
        )
      })}
    </div>
  )

  if (prefersReduced) return content

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.05, smoothWheel: true }}>
      {content}
    </ReactLenis>
  )
}

export { ImagesScrollingAnimation, StickyCard_001 }
