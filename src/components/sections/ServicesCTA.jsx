import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import PrimaryButton from "@/components/common/PrimaryButton"
import SecondaryButton from "@/components/common/SecondaryButton"
import { cta } from "@/data/services"

function ServicesCTA() {
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden">
      <img
        src={cta.image}
        alt={cta.imageAlt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/70" aria-hidden="true" />

      <Container className="relative z-10 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-2xl flex-col items-center gap-6"
        >
          <h2 className="font-heading text-3xl leading-tight text-pure-white sm:text-5xl">
            {cta.title}
          </h2>
          <p className="text-base text-pure-white/80 sm:text-lg">
            {cta.description}
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <PrimaryButton
              to="/contact"
              className="bg-beige text-charcoal hover:bg-pure-white"
            >
              Book Your Session
            </PrimaryButton>
            <SecondaryButton
              to="/contact"
              className="border-pure-white/70 text-pure-white hover:bg-pure-white hover:text-charcoal"
            >
              Contact Us
            </SecondaryButton>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

export default ServicesCTA