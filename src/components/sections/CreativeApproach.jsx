import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { approach } from "@/data/about"

function CreativeApproach() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow={approach.eyebrow}
          title={approach.title}
          align="center"
          className="mx-auto"
        />

        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {approach.steps.map((item, index) => (
            <motion.li
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col gap-3 border-t border-line pt-6 md:pt-8"
            >
              <span className="font-heading text-3xl text-beige">
                {item.step}
              </span>
              <h3 className="font-heading text-lg text-text-primary">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export default CreativeApproach