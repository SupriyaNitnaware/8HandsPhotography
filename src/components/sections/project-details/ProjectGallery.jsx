import { ZoomIn } from "lucide-react"
import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { cn } from "@/lib/utils"

function ProjectGallery({ project, onOpen }) {
  return (
    <section className="bg-ivory pb-20 md:pb-28">
      <Container>
        <SectionHeading
          eyebrow="THE COMPLETE STORY"
          title="The Full Gallery."
        />

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {project.gallery.map((image, index) => (
            <div key={image.id} className="mb-5 break-inside-avoid">
              <motion.button
                type="button"
                onClick={() => onOpen(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group media-zoom relative block w-full overflow-hidden rounded-lg bg-muted text-left shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                aria-label={`View image: ${image.caption || image.alt}`}
              >
                <div className={cn("w-full", image.ratio || "aspect-[4/5]")}>
                  <img
                    src={image.image}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                {image.caption ? (
                  <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent p-5 opacity-0 transition-opacity duration-500 ease-editorial group-hover:opacity-100">
                    <span className="text-sm text-pure-white">
                      {image.caption}
                    </span>
                  </div>
                ) : null}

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

export default ProjectGallery