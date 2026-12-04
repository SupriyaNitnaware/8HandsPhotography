import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import PrimaryButton from "@/components/common/PrimaryButton"
import SecondaryButton from "@/components/common/SecondaryButton"

function TeamCTA() {
  return (
    <section className="bg-beige py-20 md:py-24">
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-5"
        >
          <h2 className="font-heading text-3xl leading-tight text-charcoal sm:text-4xl md:text-5xl">
            Let&apos;s Create Something Beautiful Together.
          </h2>
          <p className="text-base leading-relaxed text-charcoal/80 sm:text-lg">
            Every story is different. We&apos;d love to hear yours and turn your
            special moments into timeless photographs.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <PrimaryButton
              to="/booking"
              className="bg-charcoal text-pure-white hover:bg-pure-white hover:text-charcoal"
            >
              Book a Session
            </PrimaryButton>
            <SecondaryButton
              to="/portfolio"
              className="border-charcoal text-charcoal hover:bg-charcoal hover:text-pure-white"
            >
              Explore Our Work
            </SecondaryButton>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

export default TeamCTA