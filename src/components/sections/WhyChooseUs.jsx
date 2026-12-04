import { motion } from "framer-motion"
import { Award, Eye, HeartHandshake, Sparkles } from "lucide-react"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { benefits } from "@/data/home"

const iconMap = {
  sparkles: Sparkles,
  award: Award,
  eye: Eye,
  heart: HeartHandshake,
}

const supportingImage =
  "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=1200&q=80"

function WhyChooseUs() {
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
            <div className="aspect-[3/4] w-full">
              <img
                src={supportingImage}
                alt="Close-up of a professional camera and lens on a table"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <div>
            <SectionHeading
              eyebrow="OUR APPROACH"
              title="Creating Timeless Memories, One Frame at a Time."
            />

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {benefits.map((benefit, index) => {
                const Icon = iconMap[benefit.icon] ?? Sparkles
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-col gap-3"
                  >
                    <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-charcoal">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="font-heading text-lg text-text-primary">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {benefit.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default WhyChooseUs