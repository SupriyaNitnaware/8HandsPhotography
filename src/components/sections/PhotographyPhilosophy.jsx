import { motion } from "framer-motion"
import { BookOpen, Eye, Infinity as InfinityIcon, Search } from "lucide-react"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { philosophy } from "@/data/about"

const iconMap = {
  book: BookOpen,
  eye: Eye,
  search: Search,
  infinity: InfinityIcon,
}

function PhotographyPhilosophy() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow={philosophy.eyebrow}
          title={philosophy.title}
          align="center"
          className="mx-auto"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {philosophy.cards.map((card, index) => {
            const Icon = iconMap[card.icon] ?? Eye
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col gap-4 rounded-lg border border-line bg-pure-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-charcoal">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg text-text-primary">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {card.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default PhotographyPhilosophy