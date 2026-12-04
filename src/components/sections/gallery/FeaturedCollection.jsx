import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { featured } from "@/data/gallery"

function FeaturedCollection() {
  const scrollToGrid = () => {
    document.getElementById("gallery-grid")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="FEATURED"
          title="Selected Stories."
          description="Some moments deserve to be remembered forever."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={scrollToGrid}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group media-zoom relative block overflow-hidden rounded-lg text-left shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige focus-visible:ring-offset-2 focus-visible:ring-offset-ivory md:even:translate-y-8"
              aria-label={`View gallery for ${item.title}`}
            >
              <div className="aspect-[3/4] w-full">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent p-6">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-beige">
                  {item.category}
                </span>
                <span className="mt-1 font-heading text-2xl text-pure-white">
                  {item.title}
                </span>
                <span className="mt-2 max-w-xs text-sm text-pure-white/75">
                  {item.description}
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-pure-white">
                  View Gallery
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default FeaturedCollection