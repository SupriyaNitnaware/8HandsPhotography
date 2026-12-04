import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { journey } from "@/data/team"

function PhotographyJourney() {
  return (
    <section className="bg-charcoal py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="OUR JOURNEY"
          title={journey.title}
          className="[&_span]:text-beige [&_h2]:text-pure-white"
        />

        <ol className="mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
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
              className="relative flex flex-col gap-3 border-t border-pure-white/15 pt-6 md:pt-8"
            >
              <span
                className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-beige ring-4 ring-beige/20"
                aria-hidden="true"
              />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-beige">
                {milestone.date}
              </span>
              <h3 className="font-heading text-lg text-pure-white">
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

export default PhotographyJourney