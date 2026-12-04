import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import { cn } from "@/lib/utils"

function FeaturedProjectImages({ project }) {
  return (
    <section className="bg-ivory pb-20 md:pb-28">
      <Container>
        <div className="grid gap-5 md:grid-cols-3">
          {project.featuredImages.map((image, index) => (
            <motion.div
              key={`${image.image}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "media-zoom group relative overflow-hidden rounded-lg shadow-soft",
                index === 1 ? "md:mt-10" : ""
              )}
            >
              <div
                className={cn(
                  "w-full",
                  index === 1 ? "aspect-[3/4]" : "aspect-[4/5]"
                )}
              >
                <img
                  src={image.image}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default FeaturedProjectImages