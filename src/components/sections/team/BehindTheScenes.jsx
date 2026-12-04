import { ZoomIn } from "lucide-react"
import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { behindTheScenes } from "@/data/team"
import { cn } from "@/lib/utils"

function BehindTheScenes({ onOpen }) {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="BEHIND THE CAMERA"
          title={behindTheScenes.title}
          description={behindTheScenes.description}
        />

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {behindTheScenes.images.map((image, index) => (
            <div key={image.id} className="mb-5 break-inside-avoid">
              <motion.button
                type="button"
                onClick={() => onOpen(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group media-zoom relative block w-full overflow-hidden rounded-lg bg-muted text-left shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                aria-label={`View behind the scenes: ${image.alt}`}
              >
                <div className={cn("w-full", image.ratio)}>
                  <img
                    src={image.image}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="pointer-events-none absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal opacity-0 shadow-soft transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn className="size-5" />
                </span>
              </motion.button>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default BehindTheScenes