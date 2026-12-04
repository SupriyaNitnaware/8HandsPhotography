import { motion } from "framer-motion"

import Container from "@/components/common/Container"

const portrait =
  "https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&w=800&q=80"

function PhotographerNote({ project }) {
  return (
    <section className="bg-charcoal py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="media-zoom group relative size-32 overflow-hidden rounded-full ring-1 ring-pure-white/15 md:size-40"
          >
            <img
              src={portrait}
              alt="Portrait of the photographer behind 8 Hands Photography"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-beige">
              Behind the Story
            </span>
            <blockquote className="font-heading text-xl leading-relaxed text-pure-white sm:text-2xl">
              &ldquo;{project.photographerNote}&rdquo;
            </blockquote>
            <p className="text-sm font-medium text-pure-white/70">
              {project.photographer}
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default PhotographerNote