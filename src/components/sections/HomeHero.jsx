import { motion } from "framer-motion"
import { ArrowUpRight, ChevronDown } from "lucide-react"

import Container from "@/components/common/Container"
import PrimaryButton from "@/components/common/PrimaryButton"
import SecondaryButton from "@/components/common/SecondaryButton"
import { hero } from "@/data/home"

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

function scrollToPortfolio() {
  document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })
}

function HomeHero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      <img
        src={hero.image}
        alt={hero.imageAlt}
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-28">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.p
            variants={item}
            className="text-xs font-medium uppercase tracking-[0.35em] text-beige"
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 font-heading text-4xl leading-[1.1] text-pure-white sm:text-6xl md:text-7xl"
          >
            {hero.title}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-pure-white/80 sm:text-lg"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <PrimaryButton
              onClick={scrollToPortfolio}
              className="bg-beige text-charcoal hover:bg-pure-white"
            >
              Explore Our Work
            </PrimaryButton>
            <SecondaryButton
              to="/contact"
              className="border-pure-white/70 text-pure-white hover:bg-pure-white hover:text-charcoal"
            >
              Book a Session
              <ArrowUpRight className="size-4" />
            </SecondaryButton>
          </motion.div>
        </motion.div>
      </Container>

      <motion.button
        type="button"
        onClick={scrollToPortfolio}
        aria-label="Scroll to portfolio"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-pure-white/70 transition-colors hover:text-pure-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
      >
        <ChevronDown className="size-7" />
      </motion.button>
    </section>
  )
}

export default HomeHero