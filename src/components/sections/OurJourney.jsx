import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { journey } from "@/data/about"

function OurJourney() {
  return (
    <section className="bg-charcoal py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow={journey.eyebrow}
          title={journey.title}
          className="[&_span]:text-beige [&_h2]:text-pure-white"
        />

        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {journey.milestones.map((milestone, index) => (
            <motion.li
              key={milestone.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col gap-3 pl-8 md:pl-0 md:pt-10"
            >
              <span
                className="absolute left-0 top-1 flex size-3 items-center justify-center md:left-0 md:top-0"
                aria-hidden="true"
              >
                <span className="size-3 rounded-full bg-beige ring-4 ring-beige/20" />
              </span>
              <span
                className="absolute left-[5px] top-5 h-full w-px bg-pure-white/15 md:left-0 md:top-[5px] md:h-px md:w-full"
                aria-hidden="true"
              />

              <span className="text-xs font-medium uppercase tracking-[0.2em] text-beige">
                {milestone.date}
              </span>
              <h3 className="font-heading text-xl text-pure-white">
                {milestone.title}
              </h3>
              <p className="text-sm leading-relaxed text-pure-white/70">
                {milestone.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export default OurJourney