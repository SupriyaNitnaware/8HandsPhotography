import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { intro } from "@/data/services"

function ServicesIntroduction() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="media-zoom group relative overflow-hidden rounded-lg shadow-lift"
          >
            <div className="aspect-[4/5] w-full">
              <img
                src={intro.image}
                alt={intro.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <div>
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-base leading-relaxed text-text-secondary"
            >
              {intro.body}
            </motion.p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ServicesIntroduction