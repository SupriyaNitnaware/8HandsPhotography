import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import PrimaryButton from "@/components/common/PrimaryButton"
import SecondaryButton from "@/components/common/SecondaryButton"

function GalleryCTA() {
  return (
    <section className="bg-charcoal py-20 md:py-24">
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-5"
        >
          <h2 className="font-heading text-3xl leading-tight text-pure-white sm:text-4xl md:text-5xl">
            Your Moments Could Be Our Next Story.
          </h2>
          <p className="text-base leading-relaxed text-pure-white/75 sm:text-lg">
            Have something special coming up? Let&apos;s create photographs
            you&apos;ll treasure for a lifetime.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <PrimaryButton
              to="/contact"
              className="bg-beige text-charcoal hover:bg-pure-white"
            >
              Book a Session
            </PrimaryButton>
            <SecondaryButton
              to="/services"
              className="border-pure-white/70 text-pure-white hover:bg-pure-white hover:text-charcoal"
            >
              Explore Our Services
            </SecondaryButton>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

export default GalleryCTA