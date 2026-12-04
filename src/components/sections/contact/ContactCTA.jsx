import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import PrimaryButton from "@/components/common/PrimaryButton"
import { cta } from "@/data/contact"

function ContactCTA() {
  const scrollToForm = () => {
    document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" })
  }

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
            {cta.title}
          </h2>
          <p className="text-base leading-relaxed text-charcoal/80 sm:text-lg">
            {cta.description}
          </p>
          <div className="mt-2">
            <PrimaryButton
              onClick={scrollToForm}
              className="bg-charcoal text-pure-white hover:bg-pure-white hover:text-charcoal"
            >
              Start Your Enquiry
            </PrimaryButton>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

export default ContactCTA