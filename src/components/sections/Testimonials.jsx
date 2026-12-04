import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { testimonials } from "@/data/home"
import { cn } from "@/lib/utils"

function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const change = (dir) => {
    setDirection(dir)
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length)
  }

  const active = testimonials[index]

  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="CLIENT STORIES"
          title="Kind Words From Our Clients."
          align="center"
          className="mx-auto"
        />

        <div className="relative mx-auto mt-12 max-w-3xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-6 rounded-lg bg-pure-white p-8 text-center shadow-soft sm:p-12"
            >
              <div className="flex gap-1 text-beige" aria-label={`${active.rating} out of 5 stars`}>
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} className="size-5 fill-current" />
                ))}
              </div>

              <blockquote className="text-lg leading-relaxed text-text-primary sm:text-xl">
                &ldquo;{active.quote}&rdquo;
              </blockquote>

              <figcaption className="flex flex-col items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-full bg-charcoal font-heading text-pure-white">
                  {active.initials}
                </span>
                <div>
                  <p className="font-medium text-text-primary">{active.name}</p>
                  <p className="text-sm text-text-muted">{active.service}</p>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => change(-1)}
              aria-label="Previous testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-charcoal text-charcoal transition-colors hover:bg-charcoal hover:text-pure-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
            >
              <ChevronLeft className="size-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => {
                    setDirection(i > index ? 1 : -1)
                    setIndex(i)
                  }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={i === index}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === index ? "w-6 bg-beige" : "w-2 bg-line"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => change(1)}
              aria-label="Next testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-charcoal text-charcoal transition-colors hover:bg-charcoal hover:text-pure-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Testimonials