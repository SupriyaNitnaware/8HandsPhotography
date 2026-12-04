import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { MapPin } from "lucide-react"

import Container from "@/components/common/Container"

function ProjectHero({ project }) {
  const breadcrumb = [
    { label: "Home", to: "/" },
    { label: "Portfolio", to: "/portfolio" },
    { label: project.title },
  ]

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <img
        src={project.coverImage}
        alt={project.title}
        loading="eager"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/85"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-pure-white/70"
          >
            {breadcrumb.map((crumb, index) => (
              <span key={index} className="flex items-center gap-2">
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="transition-colors hover:text-pure-white"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-pure-white">{crumb.label}</span>
                )}
                {index < breadcrumb.length - 1 ? (
                  <span aria-hidden="true">/</span>
                ) : null}
              </span>
            ))}
          </nav>

          <p className="mt-6 text-xs font-medium uppercase tracking-[0.35em] text-beige">
            {project.displayCategory}
          </p>

          <h1 className="mt-4 font-heading text-4xl leading-[1.1] text-pure-white sm:text-6xl md:text-7xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-pure-white/80 sm:text-lg">
            {project.subtitle}
          </p>

          <p className="mt-4 flex items-center gap-2 text-sm text-pure-white/70">
            <MapPin className="size-4 text-beige" />
            {project.location}
          </p>
        </motion.div>
      </Container>
    </section>
  )
}

export default ProjectHero