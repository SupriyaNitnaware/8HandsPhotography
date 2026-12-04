import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"

import Container from "@/components/common/Container"
import { statistics } from "@/data/about"

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1600
    const start = performance.now()
    let frame

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <span ref={ref} className="font-heading text-4xl text-beige sm:text-5xl">
      {count}
      {suffix}
    </span>
  )
}

function AboutStatistics() {
  return (
    <section className="bg-charcoal py-20 md:py-24">
      <Container>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {statistics.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-3 text-center"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <span className="text-sm text-pure-white/70">{stat.label}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default AboutStatistics