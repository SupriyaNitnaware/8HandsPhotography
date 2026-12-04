import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { process } from "@/data/services"

function PhotographyProcess() {
  return (
    <section className="bg-charcoal py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          className="[&_span]:text-beige [&_h2]:text-pure-white"
        />

        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {process.steps.map((item, index) => (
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
              className="relative flex flex-col gap-3 border-t border-pure-white/15 pt-6 md:pt-8"
            >
              <span
                className="absolute -top-[5px] left-0 size-[9px] rounded-full bg-beige ring-4 ring-beige/20"
                aria-hidden="true"
              />
              <span className="font-heading text-3xl text-beige">
                {item.step}
              </span>
              <h3 className="font-heading text-lg text-pure-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-pure-white/70">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export default PhotographyProcess