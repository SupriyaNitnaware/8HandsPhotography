import { motion } from "framer-motion"
import { MapPin } from "lucide-react"

import Container from "@/components/common/Container"
import PrimaryButton from "@/components/common/PrimaryButton"
import { studio } from "@/data/contact"

function StudioLocation() {
  const scrollToForm = () => {
    document.getElementById("enquiry-form")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="bg-ivory py-20 md:py-24">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-charcoal">
              <MapPin className="size-5" />
            </span>
            <h2 className="font-heading text-3xl leading-tight text-text-primary sm:text-4xl">
              {studio.title}
            </h2>
            <p className="text-base font-medium text-charcoal">
              {studio.location}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-text-secondary">
              {studio.note}
            </p>
            <div className="mt-2">
              <PrimaryButton onClick={scrollToForm}>
                Get in Touch
              </PrimaryButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-line bg-secondary"
            role="img"
            aria-label="Placeholder map illustration — verified studio address pending"
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-center gap-2 text-center">
              <MapPin className="size-8 text-beige" />
              <span className="text-sm font-medium text-text-secondary">
                Map placeholder
              </span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default StudioLocation