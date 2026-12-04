import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import { intro } from "@/data/contact"

function ContactIntroduction() {
  return (
    <section className="bg-ivory py-20 md:py-24">
      <Container className="max-w-content text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-5"
        >
          <h2 className="font-heading text-3xl leading-tight text-text-primary sm:text-4xl md:text-5xl">
            {intro.title}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {intro.description}
          </p>
        </motion.div>
      </Container>
    </section>
  )
}

export default ContactIntroduction