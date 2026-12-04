import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"

function RelatedProjects({ projects }) {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="KEEP EXPLORING" title="More Stories to Explore." />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                to={`/portfolio/${project.slug}`}
                className="group media-zoom relative block overflow-hidden rounded-lg shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                aria-label={`View project: ${project.title}`}
              >
                <div className="aspect-[4/5] w-full">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent p-6">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-beige">
                    {project.displayCategory}
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-2 font-heading text-xl text-pure-white">
                    {project.title}
                    <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default RelatedProjects